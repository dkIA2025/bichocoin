import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Lang = "pt" | "en";

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const dict: Record<Lang, Record<string, string>> = {
  pt: {
    "nav.about": "Sobre",
    "nav.how": "Como funciona",
    "nav.animals": "Bichos",
    "nav.play": "Jogar",
    "nav.roadmap": "Roadmap",
    "nav.faq": "FAQ",
    "lang.toggle": "EN",
    "hero.badge": "Construído na rede Solana",
    "hero.title": "BichoCoin: a tradição brasileira entra na era Web3.",
    "hero.desc":
      "BichoCoin é um projeto experimental inspirado na cultura dos 25 bichos, desenvolvido para explorar uma nova experiência digital na blockchain Solana.",
    "hero.cta1": "Conheça o projeto",
    "hero.cta2": "Comprar $BCHN",
    "hero.stat.network": "Rede",
    "hero.stat.token": "Token",
    "hero.stat.launch": "Lançamento",
    "about.title": "Sobre o projeto",
    "about.subtitle": "Conheça os pilares por trás da visão da BichoCoin",
    "about.c1.t": "Cultura brasileira",
    "about.c1.d":
      "Inspirado na tradição dos 25 bichos, patrimônio cultural que faz parte da identidade popular brasileira há mais de um século.",
    "about.c2.t": "Tecnologia Solana",
    "about.c2.d":
      "Construído na blockchain Solana, escolhida pela velocidade de transações, taxas baixas e ecossistema Web3 em crescimento.",
    "about.c3.t": "Transparência verificável",
    "about.c3.d":
      "Todas as operações do token são registradas on-chain, permitindo verificação pública e auditável por qualquer pessoa.",
    "about.c4.t": "Experiência digital",
    "about.c4.d":
      "Uma nova forma de interagir com a cultura dos bichos, unindo tradição e tecnologia blockchain.",
    "how.title": "Como funciona o jogo",
    "how.subtitle":
      "Jogo do bicho brasileiro na blockchain Solana — apostas e prêmios 100% on-chain",
    "how.notice":
      "Sorteio verificável por commit-reveal: o operador publica um hash do resultado antes das apostas e só revela o segredo depois, comprovando honestidade on-chain.",
    "play.connect": "Conecte sua carteira para participar do sorteio",
    "play.fee": "Taxa de entrada",
    "play.round": "Rodada",
    "play.select": "Selecione um bicho primeiro",
    "play.bet": "Apostar em",
    "play.loading": "Confirmando transação na blockchain...",
    "play.done": "Aposta enviada!",
    "play.doneDesc": "Sua aposta foi registrada on-chain.",
    "play.again": "Jogar novamente",
    "play.disclaimer":
      "Apostas reais na {net}. O sorteio usa compromisso-revelação verificável on-chain pelo operador.",
    "play.error": "Erro",
    "risk.title": "Aviso de risco",
    "risk.text":
      "Ativos cripto são altamente voláteis e podem perder parte ou todo o valor. BichoCoin é um experimento sem garantia de retorno. Não é aconselhamento financeiro.",
    "footer.rights": "Todos os direitos reservados.",
  },
  en: {
    "nav.about": "About",
    "nav.how": "How it works",
    "nav.animals": "Animals",
    "nav.play": "Play",
    "nav.roadmap": "Roadmap",
    "nav.faq": "FAQ",
    "lang.toggle": "PT",
    "hero.badge": "Built on the Solana network",
    "hero.title": "BichoCoin: Brazilian tradition enters the Web3 era.",
    "hero.desc":
      "BichoCoin is an experimental project inspired by the 25-animal culture, built to explore a new digital experience on the Solana blockchain.",
    "hero.cta1": "Learn about the project",
    "hero.cta2": "Buy $BCHN",
    "hero.stat.network": "Network",
    "hero.stat.token": "Token",
    "hero.stat.launch": "Launch",
    "about.title": "About the project",
    "about.subtitle": "Discover the pillars behind the BichoCoin vision",
    "about.c1.t": "Brazilian culture",
    "about.c1.d":
      "Inspired by the 25-animal tradition, a cultural heritage part of Brazilian popular identity for over a century.",
    "about.c2.t": "Solana technology",
    "about.c2.d":
      "Built on the Solana blockchain, chosen for fast transactions, low fees and a growing Web3 ecosystem.",
    "about.c3.t": "Verifiable transparency",
    "about.c3.d":
      "All token operations are recorded on-chain, allowing public and auditable verification by anyone.",
    "about.c4.t": "Digital experience",
    "about.c4.d":
      "A new way to interact with the animal culture, merging tradition and blockchain technology.",
    "how.title": "How the game works",
    "how.subtitle":
      "Brazilian animal game on the Solana blockchain — bets and prizes 100% on-chain",
    "how.notice":
      "Verifiable commit-reveal draw: the operator publishes a hash of the result before bets and only reveals the secret afterward, proving on-chain honesty.",
    "play.connect": "Connect your wallet to join the draw",
    "play.fee": "Entry fee",
    "play.round": "Round",
    "play.select": "Select an animal first",
    "play.bet": "Bet on",
    "play.loading": "Confirming transaction on the blockchain...",
    "play.done": "Bet sent!",
    "play.doneDesc": "Your bet was recorded on-chain.",
    "play.again": "Play again",
    "play.disclaimer":
      "Real bets on {net}. The draw uses verifiable commit-reveal on-chain by the operator.",
    "play.error": "Error",
    "risk.title": "Risk warning",
    "risk.text":
      "Crypto assets are highly volatile and may lose part or all of their value. BichoCoin is an experiment with no guaranteed return. Not financial advice.",
    "footer.rights": "All rights reserved.",
  },
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const t = useCallback((key: string) => dict[lang][key] ?? key, [lang]);
  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
