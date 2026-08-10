import { PROJECT } from "../config/project";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__brand">
              <img src="/logo-symbol.png" alt="" className="footer__logo" />
              <span className="footer__name">{PROJECT.name}</span>
            </div>
            <div className="footer__info">
              {PROJECT.name} — {PROJECT.ticker}
              <br />
              Rede {PROJECT.blockchain}
            </div>
          </div>

          <div className="footer__right">
            <p className="footer__risk-text">
              {PROJECT.name} é um projeto experimental. Ativos cripto são
              altamente voláteis. Verifique as regras da sua região.
            </p>
            <p className="footer__year">&copy; {year} {PROJECT.name}. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
