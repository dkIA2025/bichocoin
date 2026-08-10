import { PROJECT, COMING_SOON } from "../config/project";

interface Row {
  label: string;
  value: string;
  href?: string;
}

function short(addr: string): string {
  return addr.length > 12 ? `${addr.slice(0, 6)}…${addr.slice(-6)}` : addr;
}

const ITEMS: Row[] = [
  { label: "Endereço do token", value: PROJECT.tokenAddress ?? COMING_SOON, href: PROJECT.solscanUrl ?? undefined },
  { label: "Página oficial no Pump.fun", value: PROJECT.pumpFunUrl ?? COMING_SOON, href: PROJECT.pumpFunUrl ?? undefined },
  { label: "Solscan", value: PROJECT.solscanUrl ?? COMING_SOON, href: PROJECT.solscanUrl ?? undefined },
  { label: "Carteira do tesouro", value: PROJECT.treasuryWallet ?? COMING_SOON, href: PROJECT.treasuryWallet ?? undefined },
  { label: "Documentação", value: PROJECT.docsUrl ?? COMING_SOON, href: PROJECT.docsUrl ?? undefined },
];

export function Transparency() {
  return (
    <section className="transparency" id="transparency">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Transparência</h2>
          <p className="section-header__subtitle">
            Informações públicas e verificáveis sobre o projeto
          </p>
        </div>

        <div className="transparency__grid">
          {ITEMS.map((item) => (
            <div className="transparency__item" key={item.label}>
              <span className="transparency__label">{item.label}</span>
              {item.href ? (
                <a
                  className="transparency__value transparency__value--link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.value.startsWith("http") ? "Abrir" : short(item.value)}
                </a>
              ) : (
                <span className="transparency__value">{item.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
