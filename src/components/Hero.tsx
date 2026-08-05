import { PROJECT } from "../config/project";

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Built on the {PROJECT.blockchain} network
        </div>

        <div className="hero__logo-wrapper">
          <img src="/logo-bichocoin.svg" alt={`${PROJECT.name} logo`} className="hero__logo-img" />
        </div>

        <h1 className="hero__title">
          {PROJECT.name}: Brazilian tradition enters the Web3 era.
        </h1>

        <p className="hero__description">
          {PROJECT.name} is an experimental project inspired by the culture of the 25 animals,
          developed to explore a new digital experience on the {PROJECT.blockchain} blockchain.
        </p>

        <p className="hero__slogan">"{PROJECT.slogan}"</p>

        <div className="hero__buttons">
          <a href="#about" className="btn btn--primary">
            Explore the project
          </a>
          <button className="btn btn--disabled" disabled title="Purchase available soon">
            Buy {PROJECT.displayTicker}
          </button>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <div className="hero__stat-label">Network</div>
            <div className="hero__stat-value">{PROJECT.blockchain}</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-label">Token</div>
            <div className="hero__stat-value">{PROJECT.ticker}</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-label">Planned launch</div>
            <div className="hero__stat-value">{PROJECT.launchPlatform}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
