import { useI18n } from "../i18n/I18nProvider";

const STEPS_PT = [
  {
    title: "Conecte sua carteira",
    desc: "Use Phantom ou Solflare na rede Solana. Sem carteira não há aposta — tudo acontece on-chain.",
  },
  {
    title: "Escolha um dos 25 bichos",
    desc: "Selecione seu bicho (Avestruz, Águia, Burro... até a Vaca). Cada rodada abre com um compromisso de resultado assinado pelo operador.",
  },
  {
    title: "Faça sua aposta em SOL",
    desc: "Envie a aposta real na blockchain. O valor vai para o tesouro do jogo (PDA on-chain) e fica registrado de forma irreversível.",
  },
  {
    title: "O operador revela o sorteio",
    desc: "Usamos esquema commit-reveal: o resultado só é conhecido após o compromisso ser revelado e validado on-chain. Sem truque possível.",
  },
  {
    title: "Receba o prêmio se acertar",
    desc: "Quem acerta o bicho ganha o prêmio automaticamente, pago pelo contrato direto para sua carteira. Sem intermediário.",
  },
];

const STEPS_EN = [
  {
    title: "Connect your wallet",
    desc: "Use Phantom or Solflare on Solana. No wallet, no bet — everything happens on-chain.",
  },
  {
    title: "Pick one of the 25 animals",
    desc: "Choose your animal (Ostrich, Eagle, Donkey... up to the Cow). Each round opens with a result commitment signed by the operator.",
  },
  {
    title: "Place your SOL bet",
    desc: "Send the real bet on the blockchain. The amount goes to the game treasury (on-chain PDA) and is recorded irreversibly.",
  },
  {
    title: "The operator reveals the draw",
    desc: "We use a commit-reveal scheme: the result is only known after the commitment is revealed and validated on-chain. No tricks possible.",
  },
  {
    title: "Get the prize if you win",
    desc: "Whoever picks the right animal wins the prize automatically, paid by the contract straight to your wallet. No middleman.",
  },
];

export function HowItWorks() {
  const { t, lang } = useI18n();
  const STEPS = lang === "pt" ? STEPS_PT : STEPS_EN;
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">{t("how.title")}</h2>
          <p className="section-header__subtitle">{t("how.subtitle")}</p>
        </div>

        <div className="steps">
          {STEPS.map((step, i) => (
            <div className="step" key={step.title}>
              <div className="step__line">
                <div className="step__number">{i + 1}</div>
                {i < STEPS.length - 1 && <div className="step__connector" />}
              </div>
              <div className="step__content">
                <div className="step__title">{step.title}</div>
                <div className="step__desc">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="how-it-works__notice">{t("how.notice")}</p>
      </div>
    </section>
  );
}
