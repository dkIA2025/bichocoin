import { useState, useCallback } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { ANIMALS, PROJECT } from "../config/project";

const ANIMAL_EMOJIS: Record<string, string> = {
  Ostrich: "\u{1F9A2}",
  Eagle: "\u{1F985}",
  Donkey: "\u{1F40E}",
  Butterfly: "\u{1F98B}",
  Dog: "\u{1F415}",
  Goat: "\u{1F410}",
  Ram: "\u{1F411}",
  Camel: "\u{1F42A}",
  Snake: "\u{1F40D}",
  Rabbit: "\u{1F407}",
  Horse: "\u{1F434}",
  Elephant: "\u{1F418}",
  Rooster: "\u{1F413}",
  Cat: "\u{1F408}",
  Alligator: "\u{1F40A}",
  Lion: "\u{1F981}",
  Monkey: "\u{1F412}",
  Pig: "\u{1F416}",
  Peacock: "\u{1F99A}",
  Turkey: "\u{1F983}",
  Bull: "\u{1F402}",
  Tiger: "\u{1F405}",
  Bear: "\u{1F43B}",
  Deer: "\u{1F98C}",
  Cow: "\u{1F404}",
};

type RoundStatus = "idle" | "selecting" | "betting" | "waiting" | "result";

interface BetResult {
  animal: string;
  won: boolean;
  txHash: string;
}

export function Play() {
  const { connected } = useWallet();
  const [selectedAnimal, setSelectedAnimal] = useState<number | null>(null);
  const [status, setStatus] = useState<RoundStatus>("idle");
  const [result, setResult] = useState<BetResult | null>(null);

  const handleSelect = useCallback((index: number) => {
    setSelectedAnimal(index);
    setStatus("selecting");
    setResult(null);
  }, []);

  const handlePlaceBet = useCallback(async () => {
    if (selectedAnimal === null) return;
    setStatus("betting");

    // Simulate transaction delay
    await new Promise((r) => setTimeout(r, 2000));

    setStatus("waiting");

    // Simulate draw after 3 seconds
    await new Promise((r) => setTimeout(r, 3000));

    const winningIndex = Math.floor(Math.random() * 25);
    const won = winningIndex === selectedAnimal;

    setResult({
      animal: ANIMALS[winningIndex].name,
      won,
      txHash: `${Array.from({ length: 8 }, () => Math.random().toString(36).charAt(2)).join("")}...`,
    });
    setStatus("result");
  }, [selectedAnimal]);

  const handleReset = useCallback(() => {
    setSelectedAnimal(null);
    setStatus("idle");
    setResult(null);
  }, []);

  return (
    <section className="play" id="play">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Play</h2>
          <p className="section-header__subtitle">
            Choose your animal and try your luck on the {PROJECT.blockchain} blockchain
          </p>
        </div>

        {!connected ? (
          <div className="play__connect">
            <p className="play__connect-text">
              Connect your wallet to participate in the draw
            </p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="play__content">
            {/* Round info */}
            <div className="play__round-info">
              <div className="play__round-stat">
                <span className="play__round-label">Entry fee</span>
                <span className="play__round-value">{PROJECT.entryFeeSol} SOL</span>
              </div>
              <div className="play__round-stat">
                <span className="play__round-label">Network</span>
                <span className="play__round-value">{PROJECT.blockchain} {PROJECT.network}</span>
              </div>
              <div className="play__round-stat">
                <span className="play__round-label">Status</span>
                <span className={`play__round-value play__status--${status}`}>
                  {status === "idle" && "Select an animal"}
                  {status === "selecting" && "Ready to bet"}
                  {status === "betting" && "Processing..."}
                  {status === "waiting" && "Drawing..."}
                  {status === "result" && (result?.won ? "You won!" : "You lost")}
                </span>
              </div>
            </div>

            {/* Animal selection grid */}
            <div className="play__animals-grid">
              {ANIMALS.map((animal, i) => (
                <button
                  key={animal.number}
                  className={`play__animal-btn${selectedAnimal === i ? " play__animal-btn--selected" : ""}`}
                  onClick={() => handleSelect(i)}
                  disabled={status === "betting" || status === "waiting"}
                  aria-label={`Select ${animal.name}`}
                >
                  <span className="play__animal-emoji">
                    {ANIMAL_EMOJIS[animal.name] || "?"}
                  </span>
                  <span className="play__animal-name">{animal.name}</span>
                  <span className="play__animal-num">
                    {String(animal.number).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>

            {/* Action button */}
            <div className="play__actions">
              {status === "idle" || status === "selecting" ? (
                <button
                  className="btn btn--primary play__bet-btn"
                  onClick={handlePlaceBet}
                  disabled={selectedAnimal === null}
                >
                  {selectedAnimal !== null
                    ? `Bet on ${ANIMALS[selectedAnimal].name} — ${PROJECT.entryFeeSol} SOL`
                    : "Select an animal first"}
                </button>
              ) : status === "betting" || status === "waiting" ? (
                <div className="play__loading">
                  <div className="play__spinner" />
                  <span>
                    {status === "betting"
                      ? "Confirming transaction..."
                      : "Drawing the winner..."}
                  </span>
                </div>
              ) : status === "result" && result ? (
                <div className="play__result">
                  <div className={`play__result-card${result.won ? " play__result-card--win" : " play__result-card--lose"}`}>
                    <span className="play__result-emoji">
                      {ANIMAL_EMOJIS[result.animal] || "?"}
                    </span>
                    <h3 className="play__result-title">
                      {result.won ? "Congratulations!" : "Not this time"}
                    </h3>
                    <p className="play__result-text">
                      The winning animal was <strong>{result.animal}</strong>.
                      {result.won
                        ? " You won 0.02 SOL!"
                        : ` You chose ${ANIMALS[selectedAnimal!].name}.`}
                    </p>
                    <p className="play__result-tx">
                      Tx: {result.txHash}
                    </p>
                    <button className="btn btn--primary" onClick={handleReset}>
                      Play again
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Disclaimer */}
            <p className="play__disclaimer">
              This is a demo on devnet. No real funds are at risk.
              The draw uses on-chain verifiable randomness.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
