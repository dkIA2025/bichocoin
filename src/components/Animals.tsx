import { ANIMALS } from "../config/project";

const ANIMAL_EMOJIS: Record<string, string> = {
  Ostrich: "\u{1F9A2}",
  Eagle: "\u{1F985}",
  Donkey: "\u{1F40E}",
  Butterfly: "\u{1F98B}",
  Dog: "\u{1F415}",
  Goat: "\u{1F410}",
  Ram: "\u{1F411}",
  Camel: "\u{1F42A}",
  Snake: "\u{1F40D}",
  Rabbit: "\u{1F407}",
  Horse: "\u{1F434}",
  Elephant: "\u{1F418}",
  Rooster: "\u{1F413}",
  Cat: "\u{1F408}",
  Alligator: "\u{1F40A}",
  Lion: "\u{1F981}",
  Monkey: "\u{1F412}",
  Pig: "\u{1F416}",
  Peacock: "\u{1F99A}",
  Turkey: "\u{1F983}",
  Bull: "\u{1F402}",
  Tiger: "\u{1F405}",
  Bear: "\u{1F43B}",
  Deer: "\u{1F98C}",
  Cow: "\u{1F404}",
};

export function Animals() {
  return (
    <section className="animals" id="animals">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">The 25 animals</h2>
          <p className="section-header__subtitle">
            The tradition of the 25 animals from the Brazilian jogo do bicho, represented on the blockchain
          </p>
        </div>

        <div className="animals__grid">
          {ANIMALS.map((animal) => (
            <div className="animal-card" key={animal.number}>
              <span className="animal-card__icon" role="img" aria-label={animal.name}>
                {ANIMAL_EMOJIS[animal.name] || "\u{2753}"}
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
