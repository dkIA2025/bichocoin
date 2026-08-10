import { ANIMALS } from "../config/project";

const ANIMAL_EMOJIS: Record<string, string> = {
  Avestruz: "🦢",
  Águia: "🦅",
  Burro: "🐴",
  Borboleta: "🦋",
  Cachorro: "🐕",
  Cabra: "🐐",
  Carneiro: "🐑",
  Camelo: "🐫",
  Cobra: "🐍",
  Coelho: "🐇",
  Cavalo: "🐎",
  Elefante: "🐘",
  Galo: "🐓",
  Gato: "🐈",
  Jacaré: "🐊",
  Leão: "🦁",
  Macaco: "🐒",
  Porco: "🐖",
  Pavão: "🦚",
  Peru: "🦃",
  Touro: "🐂",
  Tigre: "🐅",
  Urso: "🐻",
  Veado: "🦌",
  Vaca: "🐄",
};

export function Animals() {
  return (
    <section className="animals" id="animals">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Os 25 bichos</h2>
          <p className="section-header__subtitle">
            A tradição dos 25 bichos do jogo do bicho brasileiro, representada na blockchain
          </p>
        </div>

        <div className="animals__grid">
          {ANIMALS.map((animal) => (
            <div className="animal-card" key={animal.number}>
              <span className="animal-card__icon" role="img" aria-label={animal.name}>
                {ANIMAL_EMOJIS[animal.name] || "❓"}
              </span>
              <div className="animal-card__number">
                {String(animal.number).padStart(2, "0")}
              </div>
              <div className="animal-card__name">{animal.name}</div>
              <div className="animal-card__group">{animal.group}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
