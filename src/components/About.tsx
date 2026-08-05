const CARDS = [
  {
    icon: "\u{1F3DF}",
    title: "Brazilian culture",
    text: "Inspired by the tradition of the 25 animals, a cultural heritage that has been part of Brazilian popular identity for over a century.",
  },
  {
    icon: "\u{26A1}",
    title: "Solana technology",
    text: "Built on the Solana blockchain, chosen for its transaction speed, low fees, and growing Web3 ecosystem.",
  },
  {
    icon: "\u{1F50D}",
    title: "Verifiable transparency",
    text: "All token operations are recorded on-chain, enabling public and auditable verification by anyone.",
  },
  {
    icon: "\u{1F4F1}",
    title: "Digital experience",
    text: "A new way to interact with the animal culture, combining tradition with blockchain technology. Future features still in development.",
  },
];

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">About the project</h2>
          <p className="section-header__subtitle">
            Discover the pillars behind the BichoCoin vision
          </p>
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
