import { useI18n } from "../i18n/I18nProvider";

export function About() {
  const { t } = useI18n();
  const CARDS = [
    {
      icon: "🏟️",
      title: t("about.c1.t"),
      text: t("about.c1.d"),
    },
    {
      icon: "⚡",
      title: t("about.c2.t"),
      text: t("about.c2.d"),
    },
    {
      icon: "🔍",
      title: t("about.c3.t"),
      text: t("about.c3.d"),
    },
    {
      icon: "📱",
      title: t("about.c4.t"),
      text: t("about.c4.d"),
    },
  ];
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">{t("about.title")}</h2>
          <p className="section-header__subtitle">{t("about.subtitle")}</p>
        </div>

        <div className="about__grid">
          {CARDS.map((card) => (
            <div className="card" key={card.title}>
              <span className="card__icon" role="img" aria-hidden="true">
                {card.icon}
              </span>
              <h3 className="card__title">{card.title}</h3>
              <p className="card__text">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
