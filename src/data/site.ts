export const SITE_URL = "https://www.acachete.xyz";

export const founder = {
  name: "Sebastián Salazar",
  location: "Cartago, Costa Rica",
  email: "sebastian.salazar.solano@gmail.com",
  github: "https://github.com/salazarsebas",
  linkedin: "https://www.linkedin.com/in/sebastian-salazar-solano/",
  x: "https://x.com/salazarsebas_cr",
};

/** Checked against GitHub and crates.io on 2026-11-30. */
export const figures = [
  { n: 530, suffix: "+", label: "Forks across Akkuea and Cougr" },
  { n: 380, suffix: "+", label: "Open-source contributors" },
  { n: 2100, suffix: "+", label: "Downloads of cougr-core" },
  { n: 3, suffix: "", label: "Hackathon prizes" },
];

export type Work = {
  name: string;
  summary: string;
  domain: string;
  stack: string[];
  note?: string;
  recognition?: string;
  live?: string;
  source?: string;
};

export const labWork: Work[] = [
  {
    name: "LumenWipe",
    summary:
      "Closes a Stellar account and recovers the XLM locked in its reserves. Unwinds trustlines, offers, signers, and DeFi positions across Blend, Aquarius, Soroswap, and Phoenix. Every transaction is signed in the browser.",
    domain: "Co-founder · Developer tooling",
    stack: ["Next.js", "Stellar SDK", "SEP-43"],
    recognition: "Stellar Community Fund, Round 44",
    live: "https://lumenwipe.com",
    source: "https://github.com/LumenWipe/lumenwipe",
  },
  {
    name: "Akkuea",
    summary:
      "Real-world asset infrastructure on Stellar: fractional property tokenization, real-estate-collateralized borrowing, and KYC/AML enforced at the contract layer.",
    domain: "Real-world assets",
    stack: ["Soroban", "Rust"],
    note: "370+ forks · 300+ contributors · funded through Drips",
    source: "https://github.com/akkuea/akkuea",
  },
  {
    name: "Cougr",
    summary:
      "An entity-component-system framework for fully on-chain games, with zero-knowledge proof flows, commit-reveal, and account abstraction.",
    domain: "On-chain games",
    stack: ["Soroban", "Rust", "ECS"],
    note: "150+ forks · 100+ contributors · 2,100+ crate downloads",
    live: "https://salazarsebas.github.io/cougr/",
    source: "https://github.com/salazarsebas/cougr",
  },
  {
    name: "stellar-zk",
    summary:
      "One CLI for zero-knowledge on Soroban: Groth16, UltraHonk, and RISC Zero on Protocol 25’s native BN254 host functions, from circuit compilation to on-chain verification.",
    domain: "Zero-knowledge",
    stack: ["Rust", "Groth16", "UltraHonk", "RISC Zero"],
    source: "https://github.com/stellar-zk/stellar-zk",
  },
  {
    name: "stellar-agentgate",
    summary:
      "A stellar-cli plugin that lets AI agents invoke Soroban contracts over MCP, with spend caps and method allow-lists enforced by an on-chain policy contract.",
    domain: "AI agents",
    stack: ["Rust", "MCP", "passkey-kit"],
    recognition: "2nd Place, CLI Plugins for Agents bounty, Stellar Summit São Paulo",
    live: "https://acachete.mintlify.site",
    source: "https://github.com/salazarsebas/stellar-agentgate",
  },
  {
    name: "Quasar",
    summary:
      "A declarative scripting language that compiles to Soroban contract invocations, handling XDR encoding, ABI type checking, and transaction assembly.",
    domain: "Developer tooling",
    stack: ["Rust", "Compiler"],
    source: "https://github.com/salazarsebas/Quasar",
  },
  {
    name: "PromptOS",
    summary:
      "An LLM cost-efficiency stack: a codebase auditor that estimates spend, a caching and prompt-compression SDK, and a router that picks the model tier by request complexity.",
    domain: "AI infrastructure",
    stack: ["TypeScript"],
    source: "https://github.com/salazarsebas/promptos",
  },
  {
    name: "zk-visual",
    summary:
      "Zero-knowledge circuits as step-by-step animation: constraint satisfaction and witness propagation you can pause, rewind, and inspect.",
    domain: "Education",
    stack: ["TypeScript"],
    live: "https://www.learn-zk.com",
    source: "https://github.com/salazarsebas/zk-visual",
  },
  {
    name: "StellarView",
    summary:
      "An open-source explorer suite for Stellar: a web explorer for ledgers, transactions, accounts, assets, and Soroban contracts, plus an indexer, a terminal explorer, and docs.",
    domain: "Co-founder · Developer tooling",
    stack: ["Next.js", "Go", "Bubble Tea"],
    live: "https://stellarview.acachete.xyz",
    source: "https://github.com/StellarViewOrg/stellarview-explorer",
  },
  {
    name: "Faucet",
    summary: "Deterministic testnet funding for Stellar developers.",
    domain: "Developer tooling",
    stack: ["Next.js", "Stellar SDK"],
    live: "https://faucet-stellar.acachete.xyz",
    source: "https://github.com/salazarsebas/acachete-faucet",
  },
];

export const partnerWork: Work[] = [
  {
    name: "Writz Protocol",
    summary:
      "Bitcoin lending on Stellar. Lock native BTC on Bitcoin, verified through Bitcoin SPV, and borrow USDC on Stellar, with no bridge, custodian, or wrapped token.",
    domain: "Co-founder · Protocol Engineering Lead",
    stack: ["Soroban", "Rust", "Bitcoin SPV"],
    recognition: "1st Place, Stellar Pulso Hackathon · Two Instawards",
    live: "https://www.writz.xyz",
    source: "https://github.com/WritzProtocol/writz",
  },
  {
    name: "Zylith",
    summary:
      "A privacy-native concentrated liquidity market maker for Bitcoin on Starknet. Swaps, mints, and burns are shielded by default and verified on-chain.",
    domain: "Team member",
    stack: ["Cairo", "Circom", "Garaga"],
    recognition: "5th Place, Privacy Track, RE{DEFINE} · Solana Latam Labs",
    live: "https://starknet.zylith.xyz",
    source: "https://github.com/salazarsebas/zylith",
  },
  {
    name: "Revolutionary Farmers",
    summary:
      "An agricultural marketplace that gives farmers escrow-backed trust in their sales, reducing dependence on intermediaries.",
    domain: "Co-founder, CTO",
    stack: ["Soroban", "Kotlin", "FastAPI"],
    recognition: "Winner, ETH Pura Vida",
    source: "https://github.com/Crypto-Jaguars",
  },
];

export const record = [
  { year: "2026", title: "Stellar Community Fund Award, Round 44", detail: "LumenWipe" },
  { year: "2026", title: "1st Place, Stellar Pulso Hackathon", detail: "Writz Protocol" },
  { year: "2026", title: "Instaward #2", detail: "Writz Protocol" },
  { year: "2026", title: "Instaward #1", detail: "Writz Protocol" },
  { year: "2026", title: "2nd Place, CLI Plugins for Agents bounty", detail: "stellar-agentgate, Stellar Summit São Paulo" },
  { year: "2026", title: "Selected, Solana Latam Labs Program", detail: "Zylith, with WayLearn and Solana Foundation" },
  { year: "2026", title: "5th Place, Privacy Track, RE{DEFINE}", detail: "Zylith, Starknet Foundation" },
  { year: "2025", title: "Stellar Fellow", detail: "OnlyDust" },
  { year: "2024", title: "Winner, ETH Pura Vida Hackathon", detail: "Revolutionary Farmers" },
];

/** Projects that get a full-screen chapter, in order. The particle field draws each chapter's number. */
export const chapterOrder = [
  { name: "LumenWipe", word: "ch1" },
  { name: "Writz Protocol", word: "ch2" },
  { name: "Akkuea", word: "ch3" },
  { name: "Cougr", word: "ch4" },
  { name: "stellar-zk", word: "ch5" },
];

const all = [...labWork, ...partnerWork];
export const chapters = chapterOrder.map((c) => ({ ...c, work: all.find((w) => w.name === c.name)! }));
export const indexWork = all.filter((w) => !chapterOrder.some((c) => c.name === w.name));
