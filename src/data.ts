// All portfolio content lives here. Edit this file, not the components.

export const profile = {
  name: "Ritvik Bhatnagar",
  role: "AI Security Engineer",
  location: "Dubai, UAE",
  email: "ritvikbhatnagar6@gmail.com",
  // Fill these in — links with an empty URL are hidden.
  linkedin: "https://www.linkedin.com/in/ritvik-bhatnagar",
  github: "",
  cv: "/Ritvik-Bhatnagar-CV.pdf",
}

export type Project = {
  id: string
  title: string
  kind: string
  year: string
  summary: string
  points: string[]
  stack: string[]
  stat?: { value: string; label: string }
  /** shown large in the index; everything else goes to "Other work" */
  featured?: boolean
  /** screenshots in /public/shots, shown in a cover flow */
  shots?: { src: string; label: string }[]
  repo?: string
  caseStudy?: string
}

export const projects: Project[] = [
  {
    id: "breachly",
    featured: true,
    shots: [{ src: "/shots/breachly-1.png", label: "Test planner" }, { src: "/shots/breachly-2.png", label: "Pentest" }, { src: "/shots/breachly-3.png", label: "Landing" }],
    caseStudy: "/breachly.html",
    title: "Breachly",
    kind: "AI Red Teaming Platform",
    year: "2026",
    summary:
      "Connect any AI endpoint, fire attack and safe prompts at it, and see exactly where it held and where it broke.",
    points: [
      "Connectors for 8 LLM providers, custom chatbots and AI firewalls — keys encrypted before they touch the database.",
      "Guardrail suites: 16 core categories, 7 agentic-AI risks and 30 industry policies across 10 sectors.",
      "Compliance view against OWASP LLM Top 10, MITRE ATLAS, NIST AI RMF and the EU AI Act, plus a 15-check pentest.",
    ],
    stack: ["Python", "FastAPI", "MongoDB", "Next.js", "Ollama", "JWT / PBKDF2"],
    stat: { value: "53", label: "guardrail suites" },
  },
  {
    id: "qml-ids",
    featured: true,
    title: "Quantum ML Intrusion Detection",
    kind: "Research · IoT Security",
    year: "2025",
    summary:
      "Anomaly-based intrusion and malware detection for IoT traffic, using a hybrid quantum–classical ensemble.",
    points: [
      "QSVM + QNN with a Random Forest meta-learner: 99.14% accuracy and 99.43% F1 on TON_IoT.",
      "Evaluated on TON_IoT and CICIDS2017, with runs on real quantum hardware.",
      "First-author paper on arXiv (2605.28879), already cited by 4 papers.",
    ],
    stack: ["PennyLane", "PyTorch", "Scikit-learn", "Databricks"],
    stat: { value: "99.14%", label: "accuracy · TON_IoT" },
  },
  {
    id: "erc1155",
    featured: true,
    shots: [{ src: "/shots/erc1155-1.png", label: "Overview" }, { src: "/shots/erc1155-2.png", label: "Permissions" }, { src: "/shots/erc1155-3.png", label: "Audit log" }],
    title: "Cross-Platform Asset Interoperability",
    kind: "Research · Blockchain",
    year: "2025",
    summary:
      "An ERC-1155 framework for secure, verifiable asset transfer between platforms — proven on a healthcare records system.",
    points: [
      "Patient and provider portals minting and sharing medical records as on-chain assets.",
      "First author of the paper presented at IEEE GLOBECOM 2026 (IEEE Xplore publication forthcoming).",
      "Since grown into a permission ledger API: data released only under a valid, purpose-bound consent, with a signed, hash-chained audit log and per-agent access control for AI.",
    ],
    stack: ["Solidity", "Hardhat", "TypeScript", "PostgreSQL", "ethers.js"],
    stat: { value: "IEEE", label: "GLOBECOM 2026" },
  },
  {
    id: "canvascode",
    featured: true,
    shots: [{ src: "/shots/canvascode-1.png", label: "Canvas" }, { src: "/shots/canvascode-2.png", label: "New worktree" }, { src: "/shots/canvascode-3.png", label: "Worktrees" }],
    title: "CanvasCode",
    kind: "Desktop App",
    year: "2026",
    summary:
      "A Figma-style infinite canvas where every frame is a live terminal running an AI coding agent in its own git worktree.",
    points: [
      "Real PTY terminals on a pan/zoom canvas, with named layouts persisted in SQLite.",
      "Per-frame worktrees with branch, dirty and ahead/behind indicators.",
    ],
    stack: ["Tauri 2", "Rust", "React", "TypeScript", "xterm.js", "Supabase"],
  },
  {
    id: "index-trader",
    featured: true,
    shots: [{ src: "/shots/index-trader-1.png", label: "Overview" }, { src: "/shots/index-trader-2.png", label: "SPY" }, { src: "/shots/index-trader-3.png", label: "Signals" }],
    title: "Index Trader",
    kind: "Market Intelligence",
    year: "2026",
    summary:
      "Evidence-based decision support for index ETFs and metals — regimes, risk, factors and backtests, with live trading deliberately disabled.",
    points: [
      "Analytics engine for regime detection, order-flow proxies, sentiment and scenario analysis.",
      "47+ deterministic tests, CI, and a one-command Docker stack.",
    ],
    stack: ["FastAPI", "Next.js", "Postgres / Timescale", "Docker", "Playwright"],
  },
  {
    id: "founder-crm",
    featured: true,
    shots: [{ src: "/shots/founder-crm-1.png", label: "Overview" }, { src: "/shots/founder-crm-2.png", label: "Outreach" }, { src: "/shots/founder-crm-3.png", label: "Opportunities" }],
    title: "Founder Discovery CRM",
    kind: "Product Research Tool",
    year: "2026",
    summary:
      "A local-first, human-in-the-loop CRM for finding a problem real companies will pay to have solved.",
    points: [
      "Extracts problems from conversations and checks every quote appears verbatim.",
      "Transparent 10-factor opportunity scoring; a test fails the build if LinkedIn automation creeps in.",
    ],
    stack: ["Next.js", "Prisma", "SQLite", "Claude API"],
  },
  {
    id: "anomaly",
    title: "Network Anomaly Detection",
    kind: "Machine Learning",
    year: "2024",
    summary: "Unsupervised detection of anomalous network traffic, served behind a Flask API.",
    points: ["Isolation Forest tuned with Optuna and validated with k-fold cross-validation."],
    stack: ["Scikit-learn", "Optuna", "Flask"],
  },
  {
    id: "fake-news",
    title: "Fake News Detection",
    kind: "Machine Learning",
    year: "2024",
    summary: "An ensemble classifier for misinformation, trained on the WELFake corpus.",
    points: ["LightGBM, logistic regression, random forest and naive Bayes, combined into one ensemble."],
    stack: ["PyTorch", "Transformers", "NLTK", "LightGBM"],
  },
  {
    id: "security-graph",
    title: "AI Security Graph",
    kind: "Concept · In design",
    year: "Next",
    summary:
      "Map a codebase as a graph and show the exact path from user input to the vulnerable line — not just that a bug exists.",
    points: ["Routes, services, middleware, auth and data stores as one navigable exploit map."],
    stack: ["Static analysis", "LLMs", "Graph UI"],
  },
]

export const folders = [
  { label: "Security", art: "ember" as const, tone: "dark" as const, ids: ["breachly", "security-graph", "anomaly"] },
  { label: "Research", art: "aurora" as const, tone: "light" as const, ids: ["qml-ids", "erc1155", "fake-news"] },
  { label: "Products", art: "verdant" as const, tone: "dark" as const, ids: ["canvascode", "index-trader", "founder-crm"] },
]

export const experience = [
  {
    period: "Jan 2026 — Now",
    role: "Junior AI Generalist",
    org: "LockThreat",
    focus: "AI Security & Security Testing",
    points: [
      "Engineered an adversarial security-testing pipeline evaluating 80,000+ benign and adversarial cases across 16 categories — generation, execution, classification and reporting, fully automated.",
      "Built an AI model discovery module aggregating security-relevant models from Hugging Face, GitHub and OpenRouter for LLM red teaming.",
      "Ran adversarial testing, control validation and regression analysis on evasion, latency, false positives and detection failures.",
      "Owned end-to-end QA of the LockThreat security console across frontend and backend.",
    ],
  },
  {
    period: "Jun — Aug 2024",
    role: "Software Developer Intern",
    org: "Codelattice Digital Solutions",
    focus: "Full-stack",
    points: [
      "Developed and debugged a full-stack Flask application with REST APIs and AI integration, from API design to deployment.",
    ],
  },
]

export const skills = [
  {
    group: "Security",
    items: ["Adversarial testing", "LLM red teaming", "Vulnerability assessment", "Intrusion detection", "Malware detection", "Detection engineering", "Security control validation", "Security analytics"],
  },
  {
    group: "AI / ML",
    items: ["PyTorch", "Scikit-learn", "Hugging Face", "LangChain", "FAISS · RAG", "Model evaluation", "Claude Code"],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "REST APIs", "SQL", "MongoDB", "Concurrent processing"],
  },
  {
    group: "Systems",
    items: ["Linux", "Docker", "TCP/IP · DNS", "Network security", "Subnetting", "AWS", "Git"],
  },
]

export const education = [
  { period: "2022 — 2026", title: "B.E. Computer Science", org: "BITS Pilani, Dubai", note: "CGPA 8.49 / 10" },
  { period: "2022", title: "Higher Secondary", org: "GEMS New Millennium School", note: "88%" },
]

export const certifications = [
  "IBM — Cybersecurity Fundamentals",
  "Mastercard — Cybersecurity Job Simulation",
  "J.P. Morgan — AWS Solutions Architecture",
  "Anthropic — Claude Code 101",
  "Anthropic — Claude Code in Action",
  "Google Cloud — Introduction to Generative AI",
  "Autodesk — UAE AI Camp",
]

export const publications = [
  {
    id: "meta-quantum",
    title: "Meta-Quantum Ensemble Framework for Robust Network Intrusion Detection",
    authors: ["Ritvik Bhatnagar", "Nouhaila Innan", "Angel Arul Jothi J.", "Muhammad Shafique"],
    venue: "arXiv preprint",
    date: "May 2026",
    field: "Quantum Physics · Cryptography and Security",
    citations: 4,
    badge: { value: "99.14%", label: "accuracy · TON_IoT" },
    motif: "orbit",
    summary:
      "Can different kinds of quantum models catch network attacks better together than alone? This paper combines a Quantum Support Vector Machine and a Quantum Neural Network, with a Random Forest making the final decision from both.",
    results: [
      { dataset: "TON IoT", version: "Hard-vote", accuracy: "99.14%", f1: "99.43%" },
      { dataset: "TON IoT", version: "Probability", accuracy: "98.57%", f1: "99.05%" },
      { dataset: "CICIDS2017", version: "Probability", accuracy: "97.14%", f1: "81.48%" },
    ],
    finding:
      "Combining the quantum models improved selected metrics, although Random Forest and XGBoost on their own still scored highest.",
    links: [
      { label: "Abstract", href: "https://arxiv.org/abs/2605.28879" },
      { label: "PDF", href: "https://arxiv.org/pdf/2605.28879" },
      { label: "Web version", href: "https://arxiv.org/html/2605.28879" },
      { label: "DOI", href: "https://doi.org/10.48550/arXiv.2605.28879" },
    ],
    bibtex: `@misc{bhatnagar2026metaquantum,
  title={Meta-Quantum Ensemble Framework for Robust Network Intrusion Detection},
  author={Ritvik Bhatnagar and Nouhaila Innan and Angel Arul Jothi J. and Muhammad Shafique},
  year={2026},
  eprint={2605.28879},
  archivePrefix={arXiv},
  primaryClass={quant-ph},
  url={https://arxiv.org/abs/2605.28879}
}`,
  },
  {
    id: "interop",
    title: "Secure Cross-platform Interoperability using Blockchain for Healthcare Management System as Proof of Concept",
    authors: ["Ritvik Bhatnagar", "Pranav M. Pawar", "Mithun Mukherjee", "Raja Muthalagu", "Constandinos X. Mavromoustakis", "Mian Guo", "Zhiping Peng"],
    venue: "Presented at IEEE GLOBECOM 2026",
    date: "2026",
    field: "IEEE Xplore publication forthcoming",
    summary:
      "Digital assets stay locked inside the platform that issued them. This paper proposes a blockchain framework for secure, verifiable asset transfer across platforms, with a unified identity and ownership layer. As a proof of concept it runs a healthcare consent system, where patients own ERC-1155 medical-record tokens and decide which providers can access them.",
    badge: { value: "ERC-1155", label: "consent as a token" },
    motif: "chain",
    stats: [
      { value: "3", label: "permission levels · patient, provider, record" },
      { value: "2", label: "consent states · grant / revoke" },
      { value: "4", label: "audited events · mint, grant, revoke, access" },
      { value: "7", label: "contract operations" },
      { value: "4", label: "assets in one parallel batch" },
    ],
    contributions: [
      "Interoperability model that keeps per-asset permissions intact when ownership transfers.",
      "ERC-1155 as one unified representation for multi-asset lifecycles under a single contract.",
      "Three-level patient–provider–record mapping that turns consent into on-chain decisions.",
      "Event-driven audit trail for immutable traceability of every consent transition.",
      "End-to-end proof of concept with separate patient and provider portals.",
    ],
    finding:
      "Swap medical records for avatars, items or NFTs and the same design gives a direct model for metaverse asset portability. Medical data stays off-chain, so PHI never touches the ledger.",
    tags: ["Smart Contracts", "ERC-1155", "Decentralized Identity", "Interoperability", "Metaverse Asset Portability"],
  },
] as {
  id: string
  title: string
  authors: string[]
  venue: string
  date: string
  field: string
  citations?: number
  summary: string
  results?: { dataset: string; version: string; accuracy: string; f1: string }[]
  finding?: string
  badge?: { value: string; label: string }
  motif?: "orbit" | "chain"
  stats?: { value: string; label: string }[]
  contributions?: string[]
  tags?: string[]
  links?: { label: string; href: string }[]
  bibtex?: string
}[]

export const citedBy = [
  {
    title: "QUANTUM-IDS: a quantum-inspired deep learning framework with multi-scale temporal analysis and meta-learning for network intrusion detection",
    authors: "K. Sudhakar, Vishnu Kumar Mishra, Parthasaradhi Mayasala, B. Hari Krishna, S. Satya Narayana",
    venue: "Scientific Reports",
    date: "Nov 2026",
    href: "https://doi.org/10.1038/s41598-026-80908-0",
  },
  {
    title: "How Quantum Is the Advantage? A Fair, Calibration- and Noise-Aware Benchmark and Attribution Audit of Quantum Machine Learning for Network Intrusion Detection",
    authors: "Syeda Anshrah Gillani, Mirza Samad Ahmed Baig, Shahid Munir Shah, Asher Ali, Hamzah Siddiqui",
    venue: "arXiv",
    date: "Aug 2026",
    href: "https://arxiv.org/abs/2608.18155",
  },
  {
    title: "Reconstructing False Alarm and Detection Rates in Quantum Machine Learning for Intrusion Detection",
    authors: "Roberto Fernández-Barrios, Iker Pastor-López, Asier González-Santocildes, Pablo García Bringas",
    venue: "arXiv",
    date: "Oct 2026",
    href: "https://arxiv.org/abs/2610.35235",
  },
  {
    title: "Q-MALDetect: Quantum Image-Based Malware Detection and Adversarial Robustness Analysis",
    authors: "Walid El Maouaki, Mohammad Izen, Nouhaila Innan, Alberto Marchisio, Muhammad Shafique",
    venue: "arXiv",
    date: "Oct 2026",
    href: "https://arxiv.org/abs/2610.26240",
  },
]
