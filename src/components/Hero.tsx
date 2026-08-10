import { PROJECT } from "../config/project";
import { useI18n } from "../i18n/I18nProvider";

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="hero" id="home">
      <div className="container hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          {t("hero.badge")}
        </div>

        <div className="hero__logo-wrapper">
          <img src="/logo-bichocoin.png" alt={`${PROJECT.name} logo`} className="hero__logo-img" />
        </div>

        <h1 className="hero__title">{t("hero.title")}</h1>

        <p className="hero__description">{t("hero.desc")}</p>

        <p className="hero__slogan">"{PROJECT.slogan}"</p>

        <div className="hero__buttons">
          <a href="#about" className="btn btn--primary">
            {t("hero.cta1")}
          </a>
          {PROJECT.pumpFunUrl ? (
            <a
              href={PROJECT.pumpFunUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              {t("hero.cta2")}
            </a>
          ) : (
            <button className="btn btn--disabled" disabled title={t("hero.cta2")}>
              {t("hero.cta2")}
            </button>
          )}
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <div className="hero__stat-label">{t("hero.stat.network")}</div>
            <div className="hero__stat-value">{PROJECT.blockchain}</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-label">{t("hero.stat.token")}</div>
            <div className="hero__stat-value">{PROJECT.ticker}</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-label">{t("hero.stat.launch")}</div>
            <div className="hero__stat-value">{PROJECT.launchPlatform}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
