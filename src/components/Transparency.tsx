import { PROJECT } from "../config/project";

const ITEMS = [
  { label: "Token address", value: PROJECT.tokenAddress ?? "Coming soon" },
  { label: "Official Pump.fun page", value: PROJECT.pumpFunUrl ?? "Coming soon" },
  { label: "Solscan", value: PROJECT.solscanUrl ?? "Coming soon" },
  { label: "Treasury wallet", value: PROJECT.treasuryWallet ?? "Coming soon" },
  { label: "Documentation", value: PROJECT.docsUrl ?? "Coming soon" },
];

export function Transparency() {
  return (
    <section className="transparency" id="transparency">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Transparency</h2>
          <p className="section-header__subtitle">
            Public and verifiable information about the project
          </p>
        </div>

        <div className="transparency__grid">
          {ITEMS.map((item) => (
            <div className="transparency__item" key={item.label}>
              <span className="transparency__label">{item.label}</span>
              <span className="transparency__value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
