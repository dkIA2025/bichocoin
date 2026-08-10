import { useCallback, useState } from "react";
import { AnchorProvider, Program, BN } from "@coral-xyz/anchor";
import type { Idl } from "@coral-xyz/anchor";
import { Connection, PublicKey, SystemProgram } from "@solana/web3.js";
import type { WalletContextState } from "@solana/wallet-adapter-react";
import idl from "../idl/bichocoin_game.json";

const PROGRAM_ID = new PublicKey(idl.address as string);

function gameStatePda(): PublicKey {
  return PublicKey.findProgramAddressSync([Buffer.from("game_state")], PROGRAM_ID)[0];
}

function betPda(round: BN, better: PublicKey): PublicKey {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("bet"), round.toArrayLike(Buffer, "le", 8), better.toBuffer()],
    PROGRAM_ID
  )[0];
}

export function useBichoGame(wallet: WalletContextState, network: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txSig, setTxSig] = useState<string | null>(null);

  const getProgram = useCallback((): { program: any; better: PublicKey } => {
    if (!wallet.publicKey || !wallet.signTransaction) {
      throw new Error("Carteira não conectada");
    }
    const endpoint =
      network === "mainnet-beta"
        ? "https://api.mainnet-beta.solana.com"
        : "https://api.devnet.solana.com";
    const connection = new Connection(endpoint, "confirmed");
    const provider = new AnchorProvider(connection, wallet as any, {
      commitment: "confirmed",
    });
    const program = new Program(idl as unknown as Idl, provider);
    return { program, better: wallet.publicKey };
  }, [wallet, network]);

  async function placeBet(round: number, animal: number): Promise<string> {
    setLoading(true);
    setError(null);
    try {
      const { program, better } = getProgram();
      const roundBn = new BN(round);
      const tx = await program.methods
        .placeBet(roundBn, animal)
        .accounts({
          better,
          gameState: gameStatePda(),
          bet: betPda(roundBn, better),
          systemProgram: SystemProgram.programId,
        })
        .rpc();
      setTxSig(tx);
      return tx;
    } catch (e: any) {
      setError(e?.message ?? "Falha ao enviar aposta");
      throw e;
    } finally {
      setLoading(false);
    }
  }

  async function fetchGameState(): Promise<any | null> {
    try {
      const { program } = getProgram();
      const gs = await program.account.gameState.fetch(gameStatePda());
      return gs;
    } catch {
      return null;
    }
  }

  return { placeBet, fetchGameState, loading, error, txSig };
}
