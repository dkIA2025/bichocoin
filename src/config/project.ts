// ============================================================
// BichoCoin — Central project configuration
// Update the values below when official data is available.
// ============================================================

export const PROJECT = {
  name: "BichoCoin",
  ticker: "BCHN",
  displayTicker: "$BCHN",
  slogan: "Your guess. Your animal. Your prize. Now on the blockchain.",
  blockchain: "Solana",
  launchPlatform: "Pump.fun",

  // Program ID (replace after deploying the Anchor program)
  programId: "7KXFE1696By6EQq1AGLLso4JS7bRgPu4LBkJL2b4ifmt",

  // Network: "devnet" | "mainnet-beta"
  network: "devnet" as const,

  // Official token address (replace when available)
  tokenAddress: null as string | null,
  // Pump.fun URL (replace when available)
  pumpFunUrl: null as string | null,
  // Solscan URL (replace when available)
  solscanUrl: null as string | null,
  // Treasury wallet (replace when available)
  treasuryWallet: null as string | null,
  // Documentation (replace when available)
  docsUrl: null as string | null,

  // Social links (replace when configured)
  socials: {
    twitter: null as string | null,
    telegram: null as string | null,
    discord: null as string | null,
  },

  // Entry fee in SOL
  entryFeeSol: 0.01,

  // Roadmap status: "planned" | "in-progress" | "done"
  roadmapStatus: {
    phase1: "in-progress" as const,
    phase2: "planned" as const,
    phase3: "planned" as const,
    phase4: "planned" as const,
  },
} as const;

// ============================================================
// Countdown — fixed date for all visitors
// Change below to the desired launch/phase date
// ISO format: "YYYY-MM-DDTHH:MM:SSZ"
// ============================================================
export const COUNTDOWN_TARGET = "2026-08-09T19:00:00Z";

// ============================================================
// The 25 animals of the traditional Brazilian game
// ============================================================
export const ANIMALS = [
  { number: 1, name: "Ostrich", group: "01–04" },
  { number: 2, name: "Eagle", group: "05–08" },
  { number: 3, name: "Donkey", group: "09–12" },
  { number: 4, name: "Butterfly", group: "13–16" },
  { number: 5, name: "Dog", group: "17–20" },
  { number: 6, name: "Goat", group: "21–24" },
  { number: 7, name: "Ram", group: "25–28" },
  { number: 8, name: "Camel", group: "29–32" },
  { number: 9, name: "Snake", group: "33–36" },
  { number: 10, name: "Rabbit", group: "37–40" },
  { number: 11, name: "Horse", group: "41–44" },
  { number: 12, name: "Elephant", group: "45–48" },
  { number: 13, name: "Rooster", group: "49–52" },
  { number: 14, name: "Cat", group: "53–56" },
  { number: 15, name: "Alligator", group: "57–60" },
  { number: 16, name: "Lion", group: "61–64" },
  { number: 17, name: "Monkey", group: "65–68" },
  { number: 18, name: "Pig", group: "69–72" },
  { number: 19, name: "Peacock", group: "73–76" },
  { number: 20, name: "Turkey", group: "77–80" },
  { number: 21, name: "Bull", group: "81–84" },
  { number: 22, name: "Tiger", group: "85–88" },
  { number: 23, name: "Bear", group: "89–92" },
  { number: 24, name: "Deer", group: "93–96" },
  { number: 25, name: "Cow", group: "97–00" },
] as const;

// ============================================================
// FAQ
// ============================================================
export const FAQ_ITEMS = [
  {
    question: "What is BichoCoin?",
    answer:
      "BichoCoin (BCHN) is an experimental token inspired by the Brazilian culture of the 25 animals, developed to explore a new digital experience on the Solana blockchain.",
  },
  {
    question: "Which network will the project use?",
    answer:
      "The project is being developed on the Solana blockchain, chosen for its transaction speed, low fees, and growing Web3 ecosystem.",
  },
  {
    question: "Where will the official address be?",
    answer:
      "The official token address will be announced on this website and on official channels as soon as it is available. Do not trust addresses shared by third parties.",
  },
  {
    question: "How do I avoid fake tokens?",
    answer:
      "Always verify the token address on the project's official channels before making any transaction. Do not trust links from direct messages or unofficial groups.",
  },
  {
    question: "When will the platform be available?",
    answer:
      "The platform is currently in development. Check the roadmap for more details on each project phase.",
  },
  {
    question: "Does buying BCHN guarantee profit?",
    answer:
      "No. Crypto assets are highly volatile and can lose part or all of their value. Buying BCHN does not represent corporate participation, guaranteed returns, or a promise of appreciation.",
  },
  {
    question: "Does this version accept bets?",
    answer:
      "No. This version is exclusively institutional and demonstrative. Participation features, draws, and payments are not yet available.",
  },
] as const;
