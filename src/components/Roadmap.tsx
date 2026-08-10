import { PROJECT } from "../config/project";

const PHASES = [
  {
    phase: 1,
    title: "Identidade & protótipo",
    status: PROJECT.roadmapStatus.phase1,
    items: [
      "Marca BichoCoin",
      "Logo",
      "Site institucional",
      "Testes de usabilidade",
    ],
  },
  {
    phase: 2,
    title: "Presença pública",
    status: PROJECT.roadmapStatus.phase2,
    items: [
      "Publicação do site",
      "Endereço oficial do token",
      "Links verificáveis",
      "Canais oficiais",
    ],
  },
  {
    phase: 3,
    title: "Demonstração técnica",
    status: PROJECT.roadmapStatus.phase3,
    items: [
      "Protótipo sem dinheiro real",
      "Testes na Solana Devnet",
      "Interface dos 25 bichos",
      "Histórico demonstrativo",
    ],
  },
  {
    phase: 4,
    title: "Segurança & conformidade",
    status: PROJECT.roadmapStatus.phase4,
    items: [
      "Revisão técnica",
      "Análise jurídica",
      "Auditoria de contrato",
      "Divulgação da carteira oficial",
    ],
  },
];

function statusLabel(status: string) {
  if (status === "in-progress") return { text: "Em desenvolvimento", cls: "phase__status--progress" };
  return { text: "Planejado", cls: "phase__status--planned" };
}

export function Roadmap() {
  return (
    <section className="roadmap" id="roadmap">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Roadmap</h2>
          <p className="section-header__subtitle">
            O caminho planejado para a BichoCoin na blockchain
          </p>
        </div>

        <div className="roadmap__phases">
          {PHASES.map((p) => {
            const s = statusLabel(p.status);
            return (
              <div className={`phase${p.status === "in-progress" ? " phase--active" : ""}`} key={p.phase}>
                <span className={`phase__status ${s.cls}`}>{s.text}</span>
                <h3 className="phase__title">
                  Fase {p.phase} — {p.title}
                </h3>
                <ul className="phase__items">
                  {p.items.map((item) => (
                    <li className="phase__item" key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
