const STEPS = [
  {
    title: "Learn about the official token",
    desc: "Find the correct BichoCoin token address on the project's official channels.",
  },
  {
    title: "Verify the public address",
    desc: "Check the contract address on Solscan or another trusted blockchain explorer.",
  },
  {
    title: "Connect a compatible wallet",
    desc: "Use a wallet that supports the Solana network, such as Phantom or Solflare.",
  },
  {
    title: "Choose an animal",
    desc: "Select from the 25 traditional animals to participate in the interactive experience.",
  },
  {
    title: "Track verifiable results",
    desc: "All results are recorded on-chain, ensuring full transparency.",
  },
];

export function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">How it will work</h2>
          <p className="section-header__subtitle">
            A future vision of the BichoCoin experience on the Solana blockchain
          </p>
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

        <p className="how-it-works__notice">
          Participation features, draws, and payments are not yet available
          in this demonstrative version.
        </p>
      </div>
    </section>
  );
}
