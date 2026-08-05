import { PROJECT } from "../config/project";

export function RiskNotice() {
  return (
    <section className="risk" id="risk-notice">
      <div className="container">
        <div className="risk__content">
          <h2 className="risk__title">Risk disclaimer</h2>
          <p className="risk__text">
            {PROJECT.name} is an experimental project. Crypto assets are highly volatile
            and may lose part or all of their value. Purchasing {PROJECT.ticker} does not
            represent corporate participation, guaranteed returns, or a promise of
            appreciation. Check the rules applicable in your region before participating.
          </p>
          <div className="risk__badges">
            <span className="risk__badge">Content for ages 18+</span>
            <span className="risk__badge">Do not use funds needed for essential expenses</span>
            <span className="risk__badge">Betting features not active in this version</span>
          </div>
        </div>
      </div>
    </section>
  );
}
