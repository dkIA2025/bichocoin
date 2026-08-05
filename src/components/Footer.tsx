import { PROJECT } from "../config/project";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__brand">
              <img src="/logo-symbol.svg" alt="" className="footer__logo" />
              <span className="footer__name">{PROJECT.name}</span>
            </div>
            <div className="footer__info">
              {PROJECT.name} — {PROJECT.ticker}
              <br />
              {PROJECT.blockchain} Network
            </div>
          </div>

          <div className="footer__right">
            <p className="footer__risk-text">
              {PROJECT.name} is an experimental project. Crypto assets are highly
              volatile. Check the rules in your region.
            </p>
            <p className="footer__year">&copy; {year} {PROJECT.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
