import { useI18n } from "../i18n/I18nProvider";

export function RiskNotice() {
  const { t, lang } = useI18n();
  return (
    <section className="risk" id="risk-notice">
      <div className="container">
        <div className="risk__content">
          <h2 className="risk__title">{t("risk.title")}</h2>
          <p className="risk__text">{t("risk.text")}</p>
          <div className="risk__badges">
            <span className="risk__badge">
              {lang === "pt" ? "Conteúdo para maiores de 18 anos" : "18+ only"}
            </span>
            <span className="risk__badge">
              {lang === "pt"
                ? "Não use recursos necessários para despesas essenciais"
                : "Do not use funds needed for essential expenses"}
            </span>
            <span className="risk__badge">
              {lang === "pt" ? "Apostas reais na blockchain Solana" : "Real bets on the Solana blockchain"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
