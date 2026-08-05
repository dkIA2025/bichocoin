import { PROJECT } from "../config/project";

const PHASES = [
  {
    phase: 1,
    title: "Identity & prototype",
    status: PROJECT.roadmapStatus.phase1,
    items: [
      "BichoCoin brand",
      "Logo",
      "Institutional website",
      "Usability testing",
    ],
  },
  {
    phase: 2,
    title: "Public presence",
    status: PROJECT.roadmapStatus.phase2,
    items: [
      "Website publication",
      "Official token address",
      "Verifiable links",
      "Official channels",
    ],
  },
  {
    phase: 3,
    title: "Technical demonstration",
    status: PROJECT.roadmapStatus.phase3,
    items: [
      "Prototype with no real money",
      "Solana Devnet testing",
      "25 animals interface",
      "Demonstrative history",
    ],
  },
  {
    phase: 4,
    title: "Security & compliance",
    status: PROJECT.roadmapStatus.phase4,
    items: [
      "Technical review",
      "Legal analysis",
      "Contract audit",
      "Official wallet disclosure",
    ],
  },
];

function statusLabel(status: string) {
  if (status === "in-progress") return { text: "In development", cls: "phase__status--progress" };
  return { text: "Planned", cls: "phase__status--planned" };
}

export function Roadmap() {
  return (
    <section className="roadmap" id="roadmap">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Roadmap</h2>
          <p className="section-header__subtitle">
            The planned path for BichoCoin on the blockchain
          </p>
        </div>

        <div className="roadmap__phases">
          {PHASES.map((p) => {
            const s = statusLabel(p.status);
            return (
              <div className={`phase${p.status === "in-progress" ? " phase--active" : ""}`} key={p.phase}>
                <span className={`phase__status ${s.cls}`}>{s.text}</span>
                <h3 className="phase__title">
                  Phase {p.phase} — {p.title}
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
