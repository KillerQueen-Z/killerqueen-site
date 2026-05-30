// 所有可编辑内容都集中在这里——改这一个文件就能更新整个网站。

export const profile = {
  handle: "KillerQueen",
  name: "Andy Chen",
  role: "EE M.S. @ USC · ML · NLP · Distributed Systems",
  location: "Los Angeles, CA",
  tagline:
    "Building the rails for autonomous agents. Scaling intelligent systems and optimizing how LLMs interact with the real world.",
  socials: {
    github: "https://github.com/KillerQueen-Z",
    linkedin: "https://www.linkedin.com/in/andy-chen-122b88379/",
    x: "https://x.com/KillerQueenAndy",
    email: "", // TODO: 填你想公开的邮箱
    blockrun: "https://blockrun.ai",
  },
};

export const about = [
  "I'm an Electrical Engineering Master's student at the University of Southern California with a deep focus on the intersection of Machine Learning, Natural Language Processing, and Distributed Computing.",
  "My technical journey is driven by a passion for scaling intelligent systems and optimizing how Large Language Models interact with real-world data — from research on robust fine-tuning to building production infra for autonomous agents.",
  "I'm equally happy reading a fresh arXiv paper at midnight, debugging CUDA kernels, or shipping TypeScript at 4 AM. Whatever the stack — if it touches AI and it's hard, I want in.",
];

export const now = [
  { label: "Studying", value: "EE M.S. @ USC · ML + NLP + Distributed Computing" },
  { label: "Researching", value: "Robust LLM fine-tuning @ USC FORTIS Lab" },
  { label: "Building", value: "Autonomous agent infra & LLM routing systems" },
  { label: "Reading", value: "Mostly arXiv. Sometimes Murakami." },
  { label: "Playing", value: "JRPGs, fighting games, and the occasional ARAM" },
  { label: "Listening", value: "Queen, J-rock, lofi when I need to focus" },
];

export type Experience = {
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  location?: string;
  type?: string;
  bullets: string[];
  tags?: string[];
};

export const experience: Experience[] = [
  {
    role: "Machine Learning Engineer Intern",
    org: "BlockRun.AI",
    orgUrl: "https://blockrun.ai",
    period: "May 2026 — Present",
    location: "San Francisco, CA",
    type: "Internship",
    bullets: [
      "Building Franklin, BlockRun's autonomous AI agent that routes across 55+ LLMs and pays for inference on-demand via x402 micropayments and USDC.",
      "Shipping the agent's core wallet + routing layer in TypeScript on Base.",
    ],
    tags: ["TypeScript", "Next.js", "x402", "Base", "USDC", "LLM Routing"],
  },
  {
    role: "Research Assistant",
    org: "USC FORTIS Lab",
    period: "Aug 2025 — Present",
    location: "Los Angeles, CA",
    type: "Part-time",
    bullets: [
      // TODO: 把这里替换成你具体在 FORTIS Lab 做的事
      "Research in machine learning systems — fine-tuning robustness and efficient inference for large language models.",
    ],
    tags: ["PyTorch", "LLM", "Research"],
  },
  {
    role: "Algorithm Intern",
    org: "Alibaba Cloud",
    period: "Jun 2024 — Jul 2025",
    location: "Hangzhou, China",
    type: "Internship",
    bullets: [
      // TODO: LinkedIn 上这条被截断了，把全文补完
      "Spearheaded fine-tuning and distillation work on internal LLM stack — Python, NLP pipelines, production ML.",
    ],
    tags: ["Python", "NLP", "LLM Fine-tuning"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  url: string;
  stars?: string;
  tags: string[];
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    name: "ClawRouter",
    blurb:
      "Smart LLM router cutting inference cost 40–92% by routing each request to the cheapest capable model. Built at BlockRun.AI.",
    url: "https://github.com/BlockRunAI/ClawRouter",
    stars: "6.5k",
    tags: ["TypeScript", "x402", "USDC", "LLM Routing"],
    highlight: true,
  },
  {
    name: "Franklin",
    blurb:
      "Open-source AI coding agent with a native wallet — 41+ models, pay-per-request in USDC. Alternative to Claude Code & Cursor.",
    url: "https://github.com/BlockRunAI/Franklin",
    stars: "633",
    tags: ["TypeScript", "Agents", "Wallet", "Base"],
    highlight: true,
  },
  {
    name: "BlockRun MCP",
    blurb:
      "Live market, research, and social data feeds for AI agents — drops straight into Claude Code over MCP.",
    url: "https://github.com/BlockRunAI/blockrun-mcp",
    stars: "469",
    tags: ["MCP", "Claude Code", "Data"],
    highlight: true,
  },
];

export const skills = {
  Languages: ["Python", "TypeScript", "C++", "Go", "SQL"],
  "ML / AI": ["PyTorch", "Transformers", "LoRA", "vLLM", "CUDA", "LangChain"],
  "Research": ["LLM fine-tuning", "Distillation", "RAG", "Evaluation"],
  "Web / Infra": ["Next.js", "Node.js", "Docker", "PostgreSQL", "Linux"],
};
