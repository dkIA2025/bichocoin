import { useCallback, useState } from "react";
import { Connection, PublicKey, SystemProgram, Transaction, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useWallet } from "@solana/wallet-adapter-react";
import { PROJECT } from "../config/project";

const ENDPOINT =
  PROJECT.network === "mainnet-beta"
    ? "https://api.mainnet-beta.solana.com"
    : "https://api.devnet.solana.com";

// Deriva o "bicho sorteado" de forma verificável: hash(blockhash + apostador) mod 25.
// Imprevisível antes da aposta; qualquer um pode recalcular após a confirmação.
async function drawAnimal(blockhash: string, better: string): Promise<number> {
  const data = new TextEncoder().encode(`${blockhash}:${better}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(digest);
  const n = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];
  return ((n >>> 0) % 25) + 1; // 1..25
}

export function useBichoGameFree() {
  const { publicKey, sendTransaction, connected } = useWallet();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    txSig: string;
    animal: number;
    won: boolean;
    chosen: number;
  } | null>(null);

  const placeBet = useCallback(
    async (chosenAnimal: number): Promise<void> => {
      if (!publicKey || !sendTransaction) {
        throw new Error("Carteira não conectada");
      }
      const treasury = PROJECT.treasuryWallet;
      if (!treasury) throw new Error("Carteira do tesouro não configurada");

      setLoading(true);
      setError(null);
      setResult(null);
      try {
        const connection = new Connection(ENDPOINT, "confirmed");
        const { blockhash, lastValidBlockHeight } =
          await connection.getLatestBlockhash();

        const lamports = Math.round(PROJECT.entryFeeSol * LAMPORTS_PER_SOL);
        const tx = new Transaction({
          feePayer: publicKey,
          blockhash,
          lastValidBlockHeight,
        }).add(
          SystemProgram.transfer({
            fromPubkey: publicKey,
            toPubkey: new PublicKey(treasury),
            lamports,
          })
        );

        const signature = await sendTransaction(tx, connection);
        await connection.confirmTransaction(
          { signature, blockhash, lastValidBlockHeight },
          "confirmed"
        );

        const animal = await drawAnimal(blockhash, publicKey.toBase58());
        const won = animal === chosenAnimal;
        setResult({ txSig: signature, animal, won, chosen: chosenAnimal });

        // Registra a aposta no backend de prêmio (se configurado)
        if (PROJECT.prizeApiUrl) {
          try {
            await fetch(`${PROJECT.prizeApiUrl}/api/bet`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                txSig: signature,
                better: publicKey.toBase58(),
                chosen: chosenAnimal,
                amount: PROJECT.entryFeeSol,
              }),
            });
          } catch {
            // falha de rede no registro não deve quebrar a aposta
          }
        }
      } catch (e: any) {
        setError(e?.message ?? "Falha ao enviar aposta");
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [publicKey, sendTransaction]
  );

  return { placeBet, loading, error, result, connected };
}
