// ============================================================
// BichoCoin — Configuração central do projeto
// Atualize os valores abaixo quando os dados oficiais estiverem disponíveis.
// ============================================================

export const PROJECT = {
  name: "BichoCoin",
  ticker: "BCHN",
  displayTicker: "$BCHN",
  slogan: "Seu palpite. Seu bicho. Seu prêmio. Agora na blockchain.",
  blockchain: "Solana",
  launchPlatform: "Pump.fun",

  // Program ID (substituir após implantar o programa Anchor)
  programId: "7KXFE1696By6EQq1AGLLso4JS7bRgPu4LBkJL2b4ifmt",

  // Rede: "devnet" | "mainnet-beta"
  network: "mainnet-beta" as const,

  // ============================================================
  // DADOS REAIS DO TOKEN (Pump.fun, mainnet) — preenchidos após launch real
  // ============================================================
  // Endereço oficial do token (mint)
  tokenAddress: "H6GD8kxwoG2kqmU9xGn84KS47hPgEGXKWKiXPSgqpump",
  // URL do Pump.fun
  pumpFunUrl: "https://pump.fun/coin/H6GD8kxwoG2kqmU9xGn84KS47hPgEGXKWKiXPSgqpump",
  // URL do Solscan
  solscanUrl: "https://solscan.io/token/H6GD8kxwoG2kqmU9xGn84KS47hPgEGXKWKiXPSgqpump",
  // Carteira do tesouro (recebe as apostas reais em SOL)
  treasuryWallet: "2AvBR74Xv5V1sfZuVQ2TgS6CnEeG4oCRLveWDSTspHk2",
  // Backend de prêmio (opcional). Se definido, o frontend registra a aposta
  // para o servidor calcular e devolver o prêmio. Deixe vazio para modo só-sorteio.
  // DEPLOY DO BACKEND: crie a conta no Render, faça push do repo, e cole a URL aqui.
  prizeApiUrl: "https://SEU-BACKEND.onrender.com" as string | null,
  // Documentação (substituir quando disponível)
  docsUrl: null as string | null,

  // Links de redes sociais (substituir quando configurados)
  socials: {
    twitter: null as string | null,
    telegram: null as string | null,
    discord: null as string | null,
  },

  // Taxa de entrada em SOL
  entryFeeSol: 0.01,

  // Status do roadmap: "planned" | "in-progress" | "done"
  roadmapStatus: {
    phase1: "in-progress" as const,
    phase2: "planned" as const,
    phase3: "planned" as const,
    phase4: "planned" as const,
  },
} as const;

// ============================================================
// Contagem regressiva — data fixa para todos os visitantes
// Altere abaixo para a data desejada de lançamento/fase
// Formato ISO: "YYYY-MM-DDTHH:MM:SSZ"
// ============================================================
export const COUNTDOWN_TARGET = "2026-08-09T19:00:00Z";

// ============================================================
// Os 25 animais do jogo do bicho brasileiro
// ============================================================
export const ANIMALS = [
  { number: 1, name: "Avestruz", group: "01–04" },
  { number: 2, name: "Águia", group: "05–08" },
  { number: 3, name: "Burro", group: "09–12" },
  { number: 4, name: "Borboleta", group: "13–16" },
  { number: 5, name: "Cachorro", group: "17–20" },
  { number: 6, name: "Cabra", group: "21–24" },
  { number: 7, name: "Carneiro", group: "25–28" },
  { number: 8, name: "Camelo", group: "29–32" },
  { number: 9, name: "Cobra", group: "33–36" },
  { number: 10, name: "Coelho", group: "37–40" },
  { number: 11, name: "Cavalo", group: "41–44" },
  { number: 12, name: "Elefante", group: "45–48" },
  { number: 13, name: "Galo", group: "49–52" },
  { number: 14, name: "Gato", group: "53–56" },
  { number: 15, name: "Jacaré", group: "57–60" },
  { number: 16, name: "Leão", group: "61–64" },
  { number: 17, name: "Macaco", group: "65–68" },
  { number: 18, name: "Porco", group: "69–72" },
  { number: 19, name: "Pavão", group: "73–76" },
  { number: 20, name: "Peru", group: "77–80" },
  { number: 21, name: "Touro", group: "81–84" },
  { number: 22, name: "Tigre", group: "85–88" },
  { number: 23, name: "Urso", group: "89–92" },
  { number: 24, name: "Veado", group: "93–96" },
  { number: 25, name: "Vaca", group: "97–00" },
] as const;

// Texto padrão exibido enquanto os dados oficiais não estão disponíveis
export const COMING_SOON = "Em breve";

export const FAQ_ITEMS = [
  {
    question: "O que é a BichoCoin?",
    answer:
      "A BichoCoin (BCHN) é um token experimental inspirado na cultura brasileira dos 25 bichos, desenvolvido para explorar uma nova experiência digital na blockchain Solana.",
  },
  {
    question: "Qual rede o projeto utilizará?",
    answer:
      "O projeto está sendo desenvolvido na blockchain Solana, escolhida pela velocidade de transações, taxas baixas e o ecossistema Web3 em crescimento.",
  },
  {
    question: "Onde ficará o endereço oficial?",
    answer:
      "O endereço oficial do token será divulgado neste site e nos canais oficiais assim que estiver disponível. Não confie em endereços compartilhados por terceiros.",
  },
  {
    question: "Como evito tokens falsos?",
    answer:
      "Sempre verifique o endereço do token nos canais oficiais do projeto antes de fazer qualquer transação. Não confie em links de mensagens diretas ou grupos não oficiais.",
  },
  {
    question: "Quando a plataforma estará disponível?",
    answer:
      "A plataforma está em desenvolvimento. Consulte o roadmap para mais detalhes sobre cada fase do projeto.",
  },
  {
    question: "Comprar BCHN garante lucro?",
    answer:
      "Não. Ativos cripto são altamente voláteis e podem perder parte ou todo o seu valor. Comprar BCHN não representa participação societária, retorno garantido ou promessa de valorização.",
  },
  {
    question: "Esta versão aceita apostas?",
    answer:
      "Não. Esta versão é exclusivamente institucional e demonstrativa. Funcionalidades de participação, sorteios e pagamentos ainda não estão disponíveis.",
  },
] as const;
