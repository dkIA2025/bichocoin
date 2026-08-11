// BichoCoin — Backend de prêmio (gratuito, sem contrato).
// Modo PAGAMENTO MANUAL (padrão): detecta ganhos e mostra quanto pagar.
// O operador paga manualmente da sua carteira Phantom/Solflare.
// Para AUTO_PAY=true, configure BICHO_KEYPAIR_JSON no ambiente.
//
// Uso: node server/prize-server.js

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
const PORT = Number(process.env.BICHO_PORT || 3000);
const PRIZE_MULTIPLIER = Number(process.env.BICHO_PRIZE_MULT || 20);
const MONITOR_MS = Number(process.env.BICHO_MONITOR_MS || 15000);
const AUTO_PAY = process.env.BICHO_AUTO_PAY === "true";

const connection = new Connection(ENDPOINT, "confirmed");
const treasury = new PublicKey(TREASURY);

// Keypair carregada apenas se AUTO_PAY=true (modo automático)
let keypair = null;
function loadKeypair() {
  if (!AUTO_PAY) return null;
  if (process.env.BICHO_KEYPAIR_JSON) {
    try {
      const arr = JSON.parse(process.env.BICHO_KEYPAIR_JSON);
      return Keypair.fromSecretKey(Uint8Array.from(arr));
    } catch (e) {
      console.error("BICHO_KEYPAIR_JSON inválido:", e);
      return null;
    }
  }
  const kpPath =
    process.env.BICHO_KEYPAIR || join(process.env.HOME || "", ".config/solana/id.json");
  try {
    const raw = JSON.parse(readFileSync(kpPath, "utf8"));
    return Keypair.fromSecretKey(Uint8Array.from(raw));
  } catch (e) {
    console.error("Erro ao carregar keypair:", e);
    return null;
  }
}
keypair = loadKeypair();

function loadBets() {
  if (!existsSync(BETS_FILE)) return [];
  try { return JSON.parse(readFileSync(BETS_FILE, "utf8")); } catch { return []; }
}
function saveBets(bets) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(BETS_FILE, JSON.stringify(bets, null, 2));
}

// SHA-256(blockhash:better) mod 25 -> 1..25
async function drawAnimal(blockhash, better) {
  const data = new TextEncoder().encode(`${blockhash}:${better}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(digest);
  const n = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];
  return ((n >>> 0) % 25) + 1;
}

async function confirmAndSettle(bet) {
  if (bet.paid || bet.failed) return bet;
  try {
    const tx = await connection.getTransaction(bet.txSig, {
      commitment: "confirmed",
      maxSupportedTransactionVersion: 0,
    });
    if (!tx) { bet.error = "tx pending"; return bet; }
    const blockhash = tx.transaction.message.getBlockhash?.() || tx.blockhash;
    const animal = await drawAnimal(blockhash, bet.better);
    bet.drawnAnimal = animal;
    bet.won = animal === bet.chosen;
    bet.settled = true;
    bet.prizeSol = bet.won ? Math.round(bet.amount * PRIZE_MULTIPLIER * 1e9) / 1e9 : 0;

    // AUTO_PAY: envia prêmio automaticamente da tesouraria
    if (AUTO_PAY && bet.won && !bet.paid && keypair) {
      try {
        const lamports = Math.round(bet.amount * PRIZE_MULTIPLIER * LAMPORTS_PER_SOL);
        const { blockhash: bh, lastValidBlockHeight } = await connection.getLatestBlockhash();
        const payTx = new Transaction({ feePayer: treasury, blockhash: bh, lastValidBlockHeight })
          .add(SystemProgram.transfer({
            fromPubkey: treasury,
            toPubkey: new PublicKey(bet.better),
            lamports,
          }));
        const sig = await connection.sendTransaction(payTx, [keypair], { skipPreflight: false });
        await connection.confirmTransaction({ signature: sig, blockhash: bh, lastValidBlockHeight }, "confirmed");
        bet.paid = true;
        bet.payoutSig = sig;
        console.log(`[AUTO-PAY] ${bet.better} recebeu ${lamports / LAMPORTS_PER_SOL} SOL | tx ${sig}`);
      } catch (e) {
        bet.error = `auto-pay failed: ${e?.message || e}`;
        console.error(`[AUTO-PAY ERROR] ${bet.txSig}:`, bet.error);
      }
    }
  } catch (e) {
    bet.error = `settle error: ${e?.message || e}`;
  }
  return bet;
}

async function monitor() {
  const bets = loadBets();
  let changed = false;
  for (const bet of bets) {
    if (bet.paid || bet.failed || bet.settled) continue;
    await confirmAndSettle(bet);
    changed = true;
  }
  if (changed) saveBets(bets);
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

  // POST /api/bet — registra aposta
  if (req.method === "POST" && req.url === "/api/bet") {
    let body = "";
    for await (const chunk of req) body += chunk;
    try {
      const data = JSON.parse(body);
      if (!data.txSig || !data.better || !data.chosen || !data.amount) {
        res.writeHead(400);
        return res.end(JSON.stringify({ error: "campos: txSig, better, chosen, amount" }));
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
    } catch {
      res.writeHead(400);
      return res.end(JSON.stringify({ error: "json inválido" }));
    }
  }

  // GET /api/wins — lista ganhadores não pagos (pra pagamento manual)
  if (req.method === "GET" && req.url === "/api/wins") {
    const pending = loadBets().filter((b) => b.won && !b.paid);
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(pending, null, 2));
  }

  // GET /api/bets — todas as apostas
  if (req.method === "GET" && req.url === "/api/bets") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(loadBets(), null, 2));
  }

  // POST /api/bets/:txSig/paid — marca aposta como paga (após pagamento manual)
  if (req.method === "POST" && req.url && req.url.startsWith("/api/bets/") && req.url.endsWith("/paid")) {
    const txSig = req.url.slice("/api/bets/".length, -"/paid".length);
    const bets = loadBets();
    const bet = bets.find((b) => b.txSig === txSig);
    if (!bet) { res.writeHead(404); return res.end(JSON.stringify({ error: "aposta não encontrada" })); }
    let body = "";
    for await (const chunk of req) body += chunk;
    let payoutSig = "";
    try { payoutSig = JSON.parse(body).payoutSig || ""; } catch { /* ok */ }
    bet.paid = true;
    bet.payoutSig = payoutSig || "manual";
    saveBets(bets);
    res.writeHead(200);
    return res.end(JSON.stringify({ ok: true }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "not found" }));
});

server.listen(PORT, () => {
  console.log(`BichoCoin prize server em http://localhost:${PORT}`);
  console.log(`Rede: ${NETWORK} | Tesouraria: ${TREASURY} | Prêmio: x${PRIZE_MULTIPLIER} | Auto-pay: ${AUTO_PAY ? "LIGADO" : "manual"}`);
  if (AUTO_PAY && !keypair) console.error("⚠️  AUTO_PAY ativo mas keypair não carregada!");
  monitor();
  setInterval(monitor, MONITOR_MS);
});
