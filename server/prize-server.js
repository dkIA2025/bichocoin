// BichoCoin — Backend de prêmio (gratuito, sem contrato).
// Monitora a tesouraria, confirma apostas, recalcula o bicho sorteado
// a partir do blockhash REAL da transação e devolve o prêmio manualmente
// (da tesouraria para o ganhador) quando há acerto.
//
// Uso:
//   node server/prize-server.js
// Requer: node 18+, @solana/web3.js (já está em node_modules), e a keypair
// da tesouraria em ~/.config/solana/id.json (carteira 2AvBR...).

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import http from "node:http";
import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DATA_DIR = join(ROOT, ".prize");
const BETS_FILE = join(DATA_DIR, "bets.json");

const NETWORK = process.env.BICHO_NETWORK || "mainnet-beta";
const ENDPOINT =
  NETWORK === "mainnet-beta"
    ? "https://api.mainnet-beta.solana.com"
    : "https://api.devnet.solana.com";
const TREASURY = process.env.BICHO_TREASURY || "2AvBR74Xv5V1sfZuVQ2TgS6CnEeG4oCRLveWDSTspHk2";
const KEYPAIR_PATH =
  process.env.BICHO_KEYPAIR || join(process.env.HOME || "", ".config/solana/id.json");
const PORT = Number(process.env.BICHO_PORT || 3000);
const PRIZE_MULTIPLIER = Number(process.env.BICHO_PRIZE_MULT || 20); // prêmio = aposta * 20
const MONITOR_MS = Number(process.env.BICHO_MONITOR_MS || 15000);

function loadKeypair() {
  // Prioriza keypair em variável de ambiente (JSON array ou string) — útil em hospedagem.
  if (process.env.BICHO_KEYPAIR_JSON) {
    try {
      const arr = JSON.parse(process.env.BICHO_KEYPAIR_JSON);
      return Keypair.fromSecretKey(Uint8Array.from(arr));
    } catch (e) {
      console.error("BICHO_KEYPAIR_JSON inválido:", e);
    }
  }
  const raw = JSON.parse(readFileSync(KEYPAIR_PATH, "utf8"));
  return Keypair.fromSecretKey(Uint8Array.from(raw));
}
const keypair = loadKeypair();

function loadBets() {
  if (!existsSync(BETS_FILE)) return [];
  try {
    return JSON.parse(readFileSync(BETS_FILE, "utf8"));
  } catch {
    return [];
  }
}
function saveBets(bets) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(BETS_FILE, JSON.stringify(bets, null, 2));
}

// Igual ao frontend: SHA-256(blockhash:better) mod 25 -> 1..25
async function drawAnimal(blockhash, better) {
  const data = new TextEncoder().encode(`${blockhash}:${better}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(digest);
  const n = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];
  return ((n >>> 0) % 25) + 1;
}

async function confirmAndSettle(bet) {
  if (bet.paid || bet.failed) return bet;

  let tx;
  try {
    tx = await connection.getTransaction(bet.txSig, {
      commitment: "confirmed",
      maxSupportedTransactionVersion: 0,
    });
  } catch (e) {
    bet.error = "tx not found yet";
    return bet;
  }
  if (!tx) {
    bet.error = "tx pending";
    return bet;
  }

  const blockhash = tx.transaction.message.getBlockhash?.() || tx.blockhash;
  const animal = await drawAnimal(blockhash, bet.better);
  bet.drawnAnimal = animal;
  bet.won = animal === bet.chosen;
  bet.settled = true;

  if (bet.won && !bet.paid) {
    try {
      const prize = Math.round(bet.amount * PRIZE_MULTIPLIER * LAMPORTS_PER_SOL);
      const { blockhash: bh, lastValidBlockHeight } =
        await connection.getLatestBlockhash();
      const payTx = new Transaction({ feePayer: treasury, blockhash, lastValidBlockHeight })
        .add(
          SystemProgram.transfer({
            fromPubkey: treasury,
            toPubkey: new PublicKey(bet.better),
            lamports: prize,
          })
        );
      const sig = await connection.sendTransaction(payTx, [keypair], {
        skipPreflight: false,
      });
      await connection.confirmTransaction({ signature: sig, blockhash, lastValidBlockHeight }, "confirmed");
      bet.paid = true;
      bet.payoutSig = sig;
      console.log(`[PAYOUT] ${bet.better} ganhou ${prize / LAMPORTS_PER_SOL} SOL | tx ${sig}`);
    } catch (e) {
      bet.error = `payout failed: ${e?.message || e}`;
      console.error(`[PAYOUT ERROR] ${bet.txSig}:`, bet.error);
    }
  }
  return bet;
}

async function monitor() {
  const bets = loadBets();
  let changed = false;
  for (const bet of bets) {
    if (bet.paid || bet.failed || bet.settled) continue;
    const updated = await confirmAndSettle(bet);
    if (updated !== bet) changed = true;
    else changed = true; // sempre salva estado
  }
  if (changed) saveBets(bets);
}

const server = http.createServer(async (req, res) => {
  // CORS simples (libera o front em qualquer origem durante o teste)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "POST" && req.url === "/api/bet") {
    let body = "";
    for await (const chunk of req) body += chunk;
    try {
      const data = JSON.parse(body);
      if (!data.txSig || !data.better || !data.chosen || !data.amount) {
        res.writeHead(400);
        return res.end(JSON.stringify({ error: "campos obrigatórios: txSig, better, chosen, amount" }));
      }
      const bets = loadBets();
      if (bets.find((b) => b.txSig === data.txSig)) {
        res.writeHead(200);
        return res.end(JSON.stringify({ ok: true, duplicate: true }));
      }
      bets.push({
        txSig: data.txSig,
        better: data.better,
        chosen: Number(data.chosen),
        amount: Number(data.amount),
        createdAt: Date.now(),
        settled: false,
        paid: false,
      });
      saveBets(bets);
      res.writeHead(200);
      return res.end(JSON.stringify({ ok: true }));
    } catch (e) {
      res.writeHead(400);
      return res.end(JSON.stringify({ error: "json inválido" }));
    }
  }

  if (req.method === "GET" && req.url === "/api/bets") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(loadBets(), null, 2));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "not found" }));
});

server.listen(PORT, () => {
  console.log(`BichoCoin prize server ouvindo em http://localhost:${PORT}`);
  console.log(`Rede: ${NETWORK} | Tesouraria: ${TREASURY} | Prêmio: x${PRIZE_MULTIPLIER}`);
  monitor();
  setInterval(monitor, MONITOR_MS);
});
