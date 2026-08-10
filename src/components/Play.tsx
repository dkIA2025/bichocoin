import { useState, useCallback } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { ANIMALS, PROJECT } from "../config/project";
import { useBichoGameFree } from "../hooks/useBichoGameFree";
import { useI18n } from "../i18n/I18nProvider";

const ANIMAL_EMOJIS: Record<string, string> = {
  Avestruz: "🦢",
  Águia: "🦅",
  Burro: "🐴",
  Borboleta: "🦋",
  Cachorro: "🐕",
  Cabra: "🐐",
  Carneiro: "🐑",
  Camelo: "🐫",
  Cobra: "🐍",
  Coelho: "🐇",
  Cavalo: "🐎",
  Elefante: "🐘",
  Galo: "🐓",
  Gato: "🐈",
  Jacaré: "🐊",
  Leão: "🦁",
  Macaco: "🐒",
  Porco: "🐖",
  Pavão: "🦚",
  Peru: "🦃",
  Touro: "🐂",
  Tigre: "🐅",
  Urso: "🐻",
  Veado: "🦌",
  Vaca: "🐄",
};

type RoundStatus = "idle" | "selecting" | "betting" | "done";

export function Play() {
  const { connected } = useWallet();
  const { t, lang } = useI18n();
  const { placeBet, loading, error, result } = useBichoGameFree();
  const [selectedAnimal, setSelectedAnimal] = useState<number | null>(null);
  const [status, setStatus] = useState<RoundStatus>("idle");

  const handleSelect = useCallback((index: number) => {
    setSelectedAnimal(index);
    setStatus("selecting");
  }, []);

  const handlePlaceBet = useCallback(async () => {
    if (selectedAnimal === null) return;
    setStatus("betting");
    try {
      await placeBet(selectedAnimal + 1);
      setStatus("done");
    } catch (e) {
      setStatus("selecting");
    }
  }, [selectedAnimal, placeBet]);

  const handleReset = useCallback(() => {
    setSelectedAnimal(null);
    setStatus("idle");
  }, []);

  const netLabel =
    PROJECT.network === "mainnet-beta"
      ? lang === "pt"
        ? "mainnet"
        : "mainnet"
      : lang === "pt"
      ? "devnet"
      : "devnet";

  const solscanTx = result?.txSig
    ? `https://solscan.io/tx/${result.txSig}${
        PROJECT.network === "mainnet-beta" ? "" : "?cluster=devnet"
      }`
    : null;

  return (
    <section className="play" id="play">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">{t("nav.play")}</h2>
          <p className="section-header__subtitle">
            {lang === "pt"
              ? `Escolha seu bicho e aposte de verdade na blockchain ${PROJECT.blockchain}`
              : `Pick your animal and bet for real on the ${PROJECT.blockchain} blockchain`}
          </p>
        </div>

        {!connected ? (
          <div className="play__connect">
            <p className="play__connect-text">{t("play.connect")}</p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="play__content">
            <div className="play__round-info">
              <div className="play__round-stat">
                <span className="play__round-label">{t("play.fee")}</span>
                <span className="play__round-value">{PROJECT.entryFeeSol} SOL</span>
              </div>
              <div className="play__round-stat">
                <span className="play__round-label">
                  {lang === "pt" ? "Rede" : "Network"}
                </span>
                <span className="play__round-value">
                  {PROJECT.blockchain} {netLabel}
                </span>
              </div>
            </div>

            {status !== "done" ? (
              <>
                <div className="play__animals-grid">
                  {ANIMALS.map((animal, i) => (
                    <button
                      key={animal.number}
                      className={`play__animal-btn${
                        selectedAnimal === i ? " play__animal-btn--selected" : ""
                      }`}
                      onClick={() => handleSelect(i)}
                      disabled={status === "betting"}
                      aria-label={`${lang === "pt" ? "Selecionar" : "Select"} ${animal.name}`}
                    >
                      <span className="play__animal-emoji">
                        {ANIMAL_EMOJIS[animal.name] || "❓"}
                      </span>
                      <span className="play__animal-name">{animal.name}</span>
                      <span className="play__animal-num">
                        {String(animal.number).padStart(2, "0")}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="play__actions">
                  {(status === "idle" || status === "selecting") && (
                    <button
                      className="btn btn--primary play__bet-btn"
                      onClick={handlePlaceBet}
                      disabled={selectedAnimal === null || loading}
                    >
                      {loading
                        ? lang === "pt"
                          ? "Aguardando assinatura..."
                          : "Awaiting signature..."
                        : selectedAnimal !== null
                        ? `${t("play.bet")} ${ANIMALS[selectedAnimal].name} — ${PROJECT.entryFeeSol} SOL`
                        : t("play.select")}
                    </button>
                  )}

                  {status === "betting" && (
                    <div className="play__loading">
                      <div className="play__spinner" />
                      <span>{t("play.loading")}</span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="play__result">
                <div
                  className={`play__result-card ${
                    result?.won ? "play__result-card--win" : "play__result-card--lose"
                  }`}
                >
                  <span className="play__result-emoji">
                    {result?.won ? "🏆" : "🎯"}
                  </span>
                  <h3 className="play__result-title">
                    {result?.won
                      ? lang === "pt"
                        ? "Você ganhou!"
                        : "You won!"
                      : lang === "pt"
                      ? "Não foi dessa vez"
                      : "Not this time"}
                  </h3>
                  <p className="play__result-text">
                    {lang === "pt" ? "Bicho sorteado: " : "Drawn animal: "}
                    <strong>
                      {result ? ANIMALS[result.animal - 1]?.name : "—"}
                    </strong>{" "}
                    {result?.won
                      ? lang === "pt"
                        ? "(você acertou!)"
                        : "(you nailed it!)"
                      : lang === "pt"
                      ? `(você escolheu ${result ? ANIMALS[result.chosen - 1]?.name : "—"})`
                      : `(you picked ${result ? ANIMALS[result.chosen - 1]?.name : "—"})`}
                  </p>
                  {solscanTx && (
                    <p className="play__result-tx">
                      <a href={solscanTx} target="_blank" rel="noopener noreferrer">
                        {lang === "pt" ? "Ver transação" : "View transaction"}
                      </a>
                    </p>
                  )}
                  <button className="btn btn--primary" onClick={handleReset}>
                    {t("play.again")}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <p className="play__disclaimer play__error">
                {t("play.error")}: {error}
              </p>
            )}

            <p className="play__disclaimer">
              {lang === "pt"
                ? "Aposta real: o SOL sai da sua carteira e vai para a tesouraria do projeto. O bicho sorteado é derivado do blockhash da transação (verificável por qualquer um). Prêmios automáticos exigem o contrato on-chain (em breve)."
                : "Real bet: SOL leaves your wallet to the project treasury. The drawn animal is derived from the transaction blockhash (anyone can verify). Automatic prizes require the on-chain contract (coming soon)."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
