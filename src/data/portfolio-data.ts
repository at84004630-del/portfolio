export type ProjectCategory =
  | "AI & Agents"
  | "Voice & Full-Stack"
  | "Backend & Data"
  | "Edge AI & Web3";

export type AccentColor =
  | "indigo"
  | "emerald"
  | "cyan"
  | "amber"
  | "violet"
  | "rose";

export interface PipelineStage {
  stage: string;
  title: string;
  detail: string;
  kind: "ingest" | "process" | "guard" | "output";
}

export interface Project {
  id: string;
  shortName: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  badge?: string;
  year: string;
  featured: boolean;
  accentColor: AccentColor;
  overview: string;
  summary: {
    problem: string;
    solution: string;
    result: string;
  };
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  compliance: string[];
  pipeline: PipelineStage[];
  githubUrl: string;
  liveDemoUrl: string;
  demoAvailable: boolean;
  liveStatusLabel?: string;
  architectureDetails: {
    architecture: string;
    keyInnovations: string[];
    securityPrivacy: string;
  };
}

export interface ResearchLabItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  summary: string;
  metrics: string[];
  techStack: string[];
  githubUrl?: string;
}

export interface HeroMode {
  id: string;
  label: string;
  headlineTag: string;
  description: string;
  focusCategory: ProjectCategory | "All";
  highlights: { label: string; value: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  statusOrGpa: string;
  details?: string[];
  coursework?: string[];
}

export interface HonorItem {
  title: string;
  event: string;
  issuer: string;
  dateOrBatch: string;
  type: "Hackathon" | "Certification" | "Leadership";
  description: string;
  badge?: string;
  certId?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Abhinav Tripathi",
    role: "AI & Systems Software Engineer",
    secondaryRole: "Multi-Agent AI · Distributed Backends · Full-Stack TypeScript",
    email: "at84004630@gmail.com",
    phone: "+91 8400463018",
    location: "Lucknow, India",
    siteUrl: "https://portfolio-1tvp.vercel.app",
    github: "https://github.com/at84004630-del",
    githubHandle: "at84004630-del",
    linkedin: "https://www.linkedin.com/in/abhinav-tripathi-22236a2a6/",
    linkedinHandle: "abhinav-tripathi-22236a2a6",
    resumePdf: "/Abhinav_Tripathi_Resume.pdf",
    coverLetterPdf: "/Abhinav_Tripathi_Cover_Letter.pdf",
    availability: "Open to Software Engineer, AI/ML & Backend Roles",
    summary:
      "MCA scholar at Amity University Online (BCA Graduate, Amity University Lucknow) engineering deterministic multi-agent orchestrators, voice-native platforms, async Python microservices, and full-stack TypeScript products.",
  },

  heroModes: [
    {
      id: "ai-systems",
      label: "AI & Multi-Agent",
      headlineTag: "Deterministic Agentic Systems & Multi-LLM Cascades",
      description:
        "Architecting LangGraph state machines, verbatim-quote verification gates, and multi-tier Gemini/Groq cascades with strict PII masking and zero-hallucination guardrails.",
      focusCategory: "AI & Agents",
      highlights: [
        { label: "Catalyst AI Rank", value: "78 / 1,400" },
        { label: "SBI GFF '26", value: "Shortlisted" },
      ],
    },
    {
      id: "backend-data",
      label: "Backend & Data",
      headlineTag: "Async Python Microservices & High-Throughput ETL",
      description:
        "Designing FastAPI SSE streaming backends, SQLAlchemy relational schemas, Bloom-filter deduplication, and 4-pass fuzzy entity resolution pipelines across thousands of records.",
      focusCategory: "Backend & Data",
      highlights: [
        { label: "Entity Graph", value: "3,000+ Nodes" },
        { label: "Dispute Latency", value: "4.2 Mins" },
      ],
    },
    {
      id: "fullstack-voice",
      label: "Voice & Full-Stack",
      headlineTag: "Voice-First TypeScript Apps & Cryptographic Proof Flows",
      description:
        "Shipping Next.js 16 / React 19 interfaces, Hinglish voice-to-challan pipelines with word-level audio provenance, and shareable client sign-off links backed by SHA-256 ledgers.",
      focusCategory: "Voice & Full-Stack",
      highlights: [
        { label: "Live Products", value: "8 Deployed" },
        { label: "Pipeline Eval", value: "100% Match" },
      ],
    },
    {
      id: "edge-web3",
      label: "Edge AI & Web3",
      headlineTag: "On-Device Hexagon NPU & Solana Anchor Smart Contracts",
      description:
        "Optimizing INT4/INT8 quantized clinical inference with 0 KB cloud data egress on Snapdragon X Elite, alongside non-custodial Solana PDA escrow vaults via Switchboard Oracles.",
      focusCategory: "Edge AI & Web3",
      highlights: [
        { label: "Cloud Egress", value: "0 KB Local" },
        { label: "Settlement", value: "Sub-Second" },
      ],
    },
  ] as HeroMode[],

  about: {
    bio: [
      "I am a Software Engineer and MCA scholar (BCA Graduate, Amity University Lucknow) building resilient, production-oriented AI platforms, distributed backends, and full-stack TypeScript applications.",
      "My work focuses on systems that do not break under ambiguity: verbatim quote-backed scoping (BriefReady), Hinglish voice-to-challan cryptographic ledgers (Pramaan), drug-conflict clinical portals (Wellness — Rank 78/1,400 in Catalyst AI), and RBI/DPDPA-compliant banking triage agents (SAATHI — SBI Hackathon @ GFF 2026 Shortlist).",
      "Across Python, TypeScript, Java, and Rust, I emphasize deterministic verification gates, automated testing (PyTest, Jest, Vitest), structured error handling, and verifiable audit trails.",
    ],
    pillars: [
      {
        title: "Deterministic Multi-Agent AI",
        desc: "LangGraph state machines, Gemini/Groq failover cascades, and hard verification gates that reject ungrounded LLM claims.",
        targetCategory: "AI & Agents" as ProjectCategory,
      },
      {
        title: "Voice-Native & Full-Stack UX",
        desc: "Next.js App Router, TypeScript, Hinglish speech normalization, and accessible dual-interface workflows.",
        targetCategory: "Voice & Full-Stack" as ProjectCategory,
      },
      {
        title: "Async Backends & ETL Pipelines",
        desc: "FastAPI SSE streaming, PostgreSQL/SQLite indexing, Bloom-filter deduplication, and 4-pass entity resolution.",
        targetCategory: "Backend & Data" as ProjectCategory,
      },
      {
        title: "Edge Privacy & Web3 Security",
        desc: "100% air-gapped INT8 Snapdragon NPU inference, HIPAA/DPDPA compliance, SHA-256 hash chains, and Solana Anchor PDAs.",
        targetCategory: "Edge AI & Web3" as ProjectCategory,
      },
    ],
    spokenLanguages: [
      { language: "English", level: "Fluent" },
      { language: "Hindi", level: "Native" },
      { language: "French", level: "Beginner" },
    ],
  },

  skills: {
    categories: [
      {
        name: "Programming Languages",
        skills: [
          { name: "Python 3.12", details: "AsyncIO, FastAPI, Pydantic v2, OOP, Scripting", level: "Advanced" },
          { name: "TypeScript & JavaScript", details: "Strict Type Safety, React 19, Next.js 16, Node.js", level: "Advanced" },
          { name: "Java", details: "Core Java, OOP, Collections Framework, DSA Practice", level: "Proficient" },
          { name: "SQL", details: "CTEs, Window Functions, Indexing, ACID Schemas", level: "Proficient" },
          { name: "Rust & Dart", details: "Solana Anchor Smart Contracts, Flutter Cross-Platform", level: "Intermediate" },
        ],
      },
      {
        name: "Generative AI & Agentic Systems",
        skills: [
          { name: "LangGraph & Multi-Agent", details: "Cyclic StateGraphs, Supervisor Routing, Deterministic Vetoes", level: "Advanced" },
          { name: "Multi-LLM Cascades", details: "Gemini 1.5 Flash, Groq Llama 3, DeepSeek Failover & Rate Limiting", level: "Advanced" },
          { name: "Verbatim & Safety Gates", details: "Client-Side PII Masking, Quote-Offset Verification, JSON Mode", level: "Advanced" },
          { name: "Edge AI & Computer Vision", details: "INT4/INT8 Quantization, Qualcomm AI Hub (Hexagon NPU), OpenCV", level: "Proficient" },
        ],
      },
      {
        name: "Web, APIs & Voice Systems",
        skills: [
          { name: "Next.js & React", details: "App Router, Tailwind CSS v4, Framer Motion, Serverless Routes", level: "Advanced" },
          { name: "FastAPI & SSE Streaming", details: "Async REST APIs, Server-Sent Events, WebSockets, OpenAPI", level: "Advanced" },
          { name: "Voice & NLP Pipelines", details: "Hinglish Numeral & Self-Correction Normalizers, Web Speech API", level: "Proficient" },
          { name: "Security & Relay Guardrails", details: "HMAC-SHA256 Sessions, SSRF-Safe Webhook Relay, RBAC", level: "Proficient" },
        ],
      },
      {
        name: "Databases & Data Engineering",
        skills: [
          { name: "PostgreSQL & SQLite", details: "Relational Modeling, Immutability Triggers, SQLAlchemy ORM", level: "Proficient" },
          { name: "Deduplication & Resolution", details: "Bloom Filters, 64-bit SimHash, Fuzzy Token-Sort Matching", level: "Proficient" },
          { name: "Redis & Blob Storage", details: "Pub/Sub State Tracking, Caching, @vercel/blob Ephemeral Cards", level: "Proficient" },
          { name: "Experimentation & Analytics", details: "Pandas, SciPy Z-Tests, Chi-Square SRM, RFM & Cohort Retention", level: "Proficient" },
        ],
      },
      {
        name: "Cloud, DevOps & Testing",
        skills: [
          { name: "Docker & Containers", details: "Multi-Stage Builds, Docker Compose, Deterministic Runtimes", level: "Proficient" },
          { name: "CI/CD & Cloud Hosting", details: "GitHub Actions, Vercel, Firebase Hosting, pnpm Monorepos", level: "Advanced" },
          { name: "Automated Verification", details: "PyTest, Jest, Vitest, Evals Runners, Incident Triage", level: "Proficient" },
          { name: "Git & Linux CLI", details: "Branching, Rebasing, Shell Scripting, Process Diagnostics", level: "Advanced" },
        ],
      },
      {
        name: "Core CS & Web3 Foundations",
        skills: [
          { name: "Data Structures & Algorithms", details: "Arrays, Two Pointers, Binary Search, Recursion, Trees & Graphs", level: "Practicing" },
          { name: "Object-Oriented & System Design", details: "Design Patterns, Clean Architecture, Modular Adapter Layers", level: "Advanced" },
          { name: "Solana & Smart Contracts", details: "Anchor Framework, Non-Custodial PDA Escrow, Switchboard Oracles", level: "Proficient" },
          { name: "Regulatory Engineering", details: "DPDPA 2023, RBI FREE-AI, HIPAA §164.312, Rule 55 CGST", level: "Proficient" },
        ],
      },
    ],
  },

  projects: [
    {
      id: "briefready",
      shortName: "BriefReady",
      title: "BriefReady — Zero-Assumption Request-to-Brief Studio",
      tagline: "CodeAstra India 2026 · Quote-Verified Client Scoping Workbench",
      category: "AI & Agents",
      badge: "Live · CodeAstra 2026",
      year: "Dec 2026",
      featured: true,
      accentColor: "indigo",
      overview:
        "Converts messy client emails, transcripts, PDFs, and DOCX files into quote-backed briefs, 60-second client sign-off links, and scope-creep defenses.",
      summary: {
        problem:
          "Builders silently guess missing scope decisions under quoting pressure, while unconstrained LLMs fabricate deliverables clients never agreed to.",
        solution:
          "Built a deterministic scoping engine with client-side PII redaction, a serverless Gemini+Groq cascade, and a verbatim-quote verification gate (`verifyAndMergeHybridClaims`) linking claims by character offset.",
        result:
          "Delivers hosted 7-day `/card/<token>` sign-off links via `@vercel/blob`, SSRF-safe webhook relays to Slack/Linear, and multi-format exports (Brief PDF, 16:9 Slide Deck PDF, Word, Markdown).",
      },
      highlights: [
        "Verbatim-quote verification gate rejects any AI-extracted claim that lacks an exact character-offset citation in the client's original text.",
        "Hosted shareable 7-day sign-off cards (`/card/<token>`) with zero-login mobile/desktop flow and 409 conflict-guarded state syncing.",
        "Server-side SSRF-hardened webhook relay (`/api/webhook-push`) blocking HTTP, localhost, RFC1918 private ranges, and cloud metadata IPs.",
      ],
      techStack: [
        "TypeScript",
        "React",
        "Vercel Blob",
        "Gemini + Groq Cascade",
        "HMAC-SHA256 Auth",
        "SSRF Relay",
        "PDF Writer",
      ],
      metrics: [
        { label: "Sign-Off Flow", value: "60s Card" },
        { label: "AI Gate", value: "Verbatim Lock" },
        { label: "File Ingestion", value: "9 Formats" },
        { label: "Deployment", value: "Live on Vercel" },
      ],
      compliance: [
        "Client-Side PII Masking",
        "SSRF IP Blocklist",
        "HMAC HttpOnly Sessions",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Sanitize & Mask",
          detail: "Ingests .eml/.pdf/.docx & masks [EMAIL_n] / [PHONE_n] locally",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Hybrid Cascade",
          detail: "Serverless Gemini + Groq fallback extraction relay",
          kind: "process",
        },
        {
          stage: "03",
          title: "Verbatim Gate",
          detail: "Rejects claims without exact character-offset quotes",
          kind: "guard",
        },
        {
          stage: "04",
          title: "Sign-Off & Export",
          detail: "7-day /card/<token> links, SSRF webhooks & 16:9 deck PDF",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/briefready",
      liveDemoUrl: "https://briefready-opal.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "Browser-first TypeScript workspace paired with serverless Vercel API handlers (`api/cards`, `api/analyze-hybrid`, `api/webhook-push`, `api/auth/[action]`) and `@vercel/blob` persistence for public sign-off links.",
        keyInnovations: [
          "Character-offset verbatim citation inspector separating Confirmed, Unclear, and Excluded clauses",
          "Portable `.briefready.json` snapshots stripping management secrets on export",
          "Custom 9-point domain rubric authoring plus built-in binary PDF brief & slide deck generation",
        ],
        securityPrivacy:
          "Redacts PII tokens before leaving the browser, signs session cookies via HMAC-SHA256 `HttpOnly`, and blocks SSRF targets on outbound webhook pushes.",
      },
    },

    {
      id: "pramaan",
      shortName: "Pramaan",
      title: "Pramaan (प्रमाण) — Hinglish Voice-to-Challan & Crypto Proof Ledger",
      tagline: "Scaler × Wispr Flow Hackathon · MSME Yard Operating System",
      category: "Voice & Full-Stack",
      badge: "100% Eval · 28/28 Tests",
      year: "Nov 2026",
      featured: true,
      accentColor: "amber",
      overview:
        "Converts 10-second spoken Hinglish dispatches at noisy material yards into Rule-55 Delivery Challans with WhatsApp confirmation and SHA-256 proof chains.",
      summary: {
        problem:
          "At dusty Indian building-material yards, paper parchis get lost and unloads are disputed weeks later—causing massive delayed MSME receivables.",
        solution:
          "Built a `pnpm` monorepo (`gate-pwa`, `dashboard`, `pipeline`, `db`, `ui`) normalizing Hinglish numerals, resolving mid-sentence self-corrections, snapping fleet plates, and chaining SHA-256 ledger events.",
        result:
          "Achieved 100% pipeline extraction accuracy on vehicle plate, buyer, quantity, and grade across `pnpm eval`, with 28/28 tests passing across 8 suites.",
      },
      highlights: [
        "Deterministic Hinglish normalizer parses spoken fillers, Indian numerals (`saade paanch -> 5.5`), and conversational self-corrections (`M20... nahi sorry M25`).",
        "Audio-to-field provenance maps extracted challan fields directly to millisecond word timestamps on the waveform.",
        "Append-only SHA-256 hash-chained proof ledger enforced with PostgreSQL immutability triggers and public `/v/[challan_no]` tamper detection.",
      ],
      techStack: [
        "TypeScript",
        "pnpm Monorepo",
        "Next.js PWA",
        "PostgreSQL RLS",
        "SHA-256 Ledger",
        "IndexedDB Outbox",
        "Rule 55 CGST",
      ],
      metrics: [
        { label: "Pipeline Eval", value: "100% Accuracy" },
        { label: "Test Suite", value: "28 / 28 Passed" },
        { label: "Dispatch Time", value: "10s Voice" },
        { label: "Zero-Key Mode", value: "Adapter Swap" },
      ],
      compliance: [
        "Rule 55 CGST Delivery Challan",
        "DPDP Act 2023",
        "PostgreSQL Append-Only Triggers",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Hold-to-Talk PWA",
          detail: "Captures noisy yard Hinglish with IndexedDB offline outbox",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Hinglish Normalizer",
          detail: "Strips fillers, parses numerals & resolves self-corrections",
          kind: "process",
        },
        {
          stage: "03",
          title: "Fleet & Rule Guard",
          detail: "Fuzzy-snaps truck plates & enforces mixer capacity + Rule 55",
          kind: "guard",
        },
        {
          stage: "04",
          title: "WhatsApp & Crypto Chain",
          detail: "1-tap site confirmation, GPS photo & SHA-256 /v/ proof",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/pramaan",
      liveDemoUrl: "https://pramaan-vert-seven.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "Modular `pnpm` workspace separating the Gate Clerk/Driver PWA, Yard Owner Dashboard (`Cmd+K`, Money-at-Risk, Tally CSV export), deterministic Hinglish NLP pipeline package, and SQL event store.",
        keyInnovations: [
          "Adapter architecture switching seamlessly between zero-key Demo Mode and Sarvam AI / Gemini / WhatsApp BSP production providers",
          "Word-level timestamp linking so clicking any challan field replays the exact audio slice",
          "Natural Hinglish audio readback confirming dispatch parameters for gloved field workers",
        ],
        securityPrivacy:
          "Append-only database triggers prevent ledger tampering; explicit Rule 55 legal scope guards prevent mislabeling challans as GST tax invoices.",
      },
    },

    {
      id: "wellness",
      shortName: "Wellness",
      title: "Wellness — Geriatric Care & Drug-Conflict Intelligence Platform",
      tagline: "Catalyst AI Hackathon · Ranked 78 / 1,400 Teams Nationwide (Top 5.5%)",
      category: "AI & Agents",
      badge: "Rank 78 / 1,400 (Top 5.5%)",
      year: "Nov 2026",
      featured: true,
      accentColor: "emerald",
      overview:
        "Asymmetric dual-interface elderly care platform pairing a voice-first senior companion with a caregiver clinical hub and real-time drug-conflict engine.",
      summary: {
        problem:
          "Seniors managing polypharmacy struggle with rigid apps and unspotted drug interactions, while family caregivers lack live adherence visibility.",
        solution:
          "Engineered an asymmetric Next.js + TypeScript platform with dual-intent voice parsing (dose confirmation + symptom capture), RBAC portals, and a pre-medication conflict engine.",
        result:
          "Ranked 78th out of 1,400 engineering teams (Top 5.5%) in Catalyst AI Hackathon, passing 22/22 automated test suites with zero build warnings.",
      },
      highlights: [
        "Ranked 78 / 1,400 teams nationwide (Top 5.5%) in the Catalyst AI Hackathon 2026 for architectural resilience and sub-second clinical API throughput.",
        "Real-time AI Pre-Medication Conflict Engine catches duplicate therapeutic classes (e.g., dual ACEI/ARB blockade) and hemorrhage risks prior to saving.",
        "Dual-intent voice companion recognizes both medication intake and physical symptoms simultaneously, feeding 14-day pre-appointment clinical briefs.",
      ],
      techStack: [
        "Next.js 14",
        "TypeScript",
        "Tailwind CSS",
        "Voice NLP",
        "Drug Conflict Engine",
        "RBAC",
        "Automated Tests",
      ],
      metrics: [
        { label: "National Rank", value: "78 / 1,400" },
        { label: "Percentile", value: "Top 5.5%" },
        { label: "Test Suite", value: "22 / 22 Passed" },
        { label: "Code Quality", value: "0 Warnings" },
      ],
      compliance: [
        "Role-Based Passcode Access",
        "Pre-Prescription Safety Gate",
        "Input Sanitization",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Senior Voice Loop",
          detail: "Parses medication intake & physical symptoms in one utterance",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Lifelong EHR Graph",
          detail: "Links doctors, diagnoses & active prescriptions chronologically",
          kind: "process",
        },
        {
          stage: "03",
          title: "Conflict Checker",
          detail: "Screens NSAID/anticoagulant & duplicate-class interactions",
          kind: "guard",
        },
        {
          stage: "04",
          title: "Caregiver Dispatch",
          detail: "14-day doctor brief synthesis & missed-dose alert pipeline",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/Wellness",
      liveDemoUrl: "https://wellness-psi-silk.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "Asymmetric dual-interface Next.js TypeScript application serving a distraction-free voice interface for elderly users alongside a dense clinical dashboard for caregivers and physicians.",
        keyInnovations: [
          "Pairwise clinical conflict evaluator guarding against dangerous polypharmacy prescriptions",
          "Dual-intent conversational NLP extracting symptom timelines directly from natural speech",
          "Automated 14-day pre-appointment clinical summary synthesizer",
        ],
        securityPrivacy:
          "Role-based access boundaries protect caregiver prescription edits while enforcing strict input sanitization and error boundaries.",
      },
    },

    {
      id: "saathi",
      shortName: "SAATHI",
      title: "SAATHI — Autonomous Banking Grievance & UPI Dispute Microservice",
      tagline: "National Shortlist · SBI Hackathon @ Global Fintech Fest 2026",
      category: "AI & Agents",
      badge: "GFF 2026 National Shortlist",
      year: "2026",
      featured: true,
      accentColor: "cyan",
      overview:
        "LangGraph + Gemini multi-agent microservice automating failed UPI payment reconciliation and fraud checks with deterministic RBI & DPDPA guardrails.",
      summary: {
        problem:
          "Failed UPI transactions traditionally suffer 3–5 day (up to 30-day) dispute delays due to manual CBS log reconciliation and compliance escalation.",
        solution:
          "Architected a LangGraph multi-agent supervisor (`Narrator`, `Shield`, `Karma`, `Proposer`, `Guardian`, `Dhan`) powered by Gemini 1.5 Flash and FastAPI SSE streaming.",
        result:
          "Shortlisted nationally by NPCI, FCC & HackCulture at SBI Hackathon (GFF 2026), cutting simulated UPI grievance turnaround to 4.2 minutes.",
      },
      highlights: [
        "Shortlisted in the Idea Submission phase of the SBI Hackathon at Global Fintech Fest 2026 (organized by NPCI, FCC & HackCulture).",
        "Multi-agent supervisor network in Python + LangGraph routes anomaly velocity checks (`Shield`), RRN reconciliation (`Karma`), and settlement proposals.",
        "Deterministic `Guardian` veto engine validates all payouts against RBI FREE-AI guidelines and DPDPA 2023 PII masking rules prior to DB commit.",
      ],
      techStack: [
        "Python 3.11+",
        "FastAPI",
        "LangGraph",
        "Gemini 1.5 Flash",
        "SSE Streaming",
        "PostgreSQL",
        "Docker",
      ],
      metrics: [
        { label: "Turnaround", value: "4.2 Mins" },
        { label: "Hackathon", value: "GFF Shortlist" },
        { label: "Compliance", value: "100% Veto Gate" },
        { label: "Streaming", value: "FastAPI SSE" },
      ],
      compliance: [
        "DPDPA 2023 PII Masking",
        "RBI FREE-AI Guidelines",
        "NPCI UPI Dispute Framework",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Narrator Ingestion",
          detail: "Captures customer UPI dispute via voice or text terminal",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Shield & Karma Agents",
          detail: "Checks fraud velocity, RRN logs & core ledger mismatches",
          kind: "process",
        },
        {
          stage: "03",
          title: "Guardian Veto Gate",
          detail: "Deterministic RBI cap & DPDPA 2023 compliance enforcement",
          kind: "guard",
        },
        {
          stage: "04",
          title: "SSE Command Stream",
          detail: "Commits audit trail & streams live telemetry to Next.js UI",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/SAATHI",
      liveDemoUrl: "https://github.com/at84004630-del/SAATHI",
      demoAvailable: false,
      liveStatusLabel: "GFF SHORTLIST",
      architectureDetails: {
        architecture:
          "Containerized FastAPI microservice hosting a cyclic LangGraph StateGraph supervisor that coordinates specialized Python agents and streams state transitions over Server-Sent Events to a Next.js console.",
        keyInnovations: [
          "Cyclic state graph allowing self-refinement loops between `Proposer` and `Guardian` before escalation",
          "Deterministic compliance guardrail eliminating LLM hallucination risk on financial refunds",
          "Real-time SSE telemetry broadcasting agent reasoning trace to operators",
        ],
        securityPrivacy:
          "Automated PII masking keeps raw banking identifiers isolated from LLM prompts while maintaining immutable audit records.",
      },
    },

    {
      id: "medtrace",
      shortName: "MedTrace",
      title: "MedTrace — Autonomous Incident Diagnostics & AST Remediation",
      tagline: "IBM Bob 2.0 Hackathon · Certificate of Completion & Excellence",
      category: "AI & Agents",
      badge: "IBM Bob 2.0 Awardee",
      year: "2026",
      featured: false,
      accentColor: "violet",
      overview:
        "5-stage concurrent diagnostic platform parsing distributed stack traces to synthesize syntax-valid AST code patches and regression tests in under 90 seconds.",
      summary: {
        problem:
          "Clinical software outages risk patient safety, yet manual triage is slow and sending raw error logs to cloud LLMs risks leaking Protected Health Information (PHI).",
        solution:
          "Built a 5-stage concurrent agent pipeline performing PHI redaction, fault localization, AST-level diff generation, and automated PyTest regression verification.",
        result:
          "Passed 16/16 automated integration tests with 0 KB PHI logging under HIPAA §164.312 & EU AI Act Article 50; awarded Certificate of Excellence at IBM Bob 2.0.",
      },
      highlights: [
        "Synthesizes reproducible test fixtures and AST-verified patches in under 90 seconds (85% triage time reduction).",
        "Zero PHI leakage guaranteed via automated regex/schema redaction prior to model inference.",
        "Verified via Dockerized CI/CD achieving 16/16 passing integration test suites.",
      ],
      techStack: [
        "TypeScript",
        "Python",
        "AST Patching",
        "PyTest",
        "Docker CI/CD",
        "HIPAA §164.312",
        "EU AI Act Art. 50",
      ],
      metrics: [
        { label: "Patch Synthesis", value: "< 90 Secs" },
        { label: "Integration Suite", value: "16 / 16 Passed" },
        { label: "PHI Logged", value: "0 KB" },
        { label: "Cert ID", value: "CMULA...8KT9U" },
      ],
      compliance: [
        "HIPAA §164.312",
        "EU AI Act Article 50",
        "Zero PHI Redaction",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Ingest & Mask",
          detail: "Strips all PHI/PII tokens from distributed runtime stack traces",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Root Localization",
          detail: "Isolates failing service boundary & constructs minimal fixture",
          kind: "process",
        },
        {
          stage: "03",
          title: "AST Patch & PyTest",
          detail: "Synthesizes syntax-valid code diff & runs 16 regression suites",
          kind: "guard",
        },
        {
          stage: "04",
          title: "Audit Ready PR",
          detail: "Outputs EU AI Act Art. 50 audit trace & verified patch",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/MedTrace",
      liveDemoUrl: "https://medtrace-ai.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "5-stage concurrent remediation pipeline paired with a Next.js diagnostic console and containerized PyTest verification harness.",
        keyInnovations: [
          "AST-level patching guarantees syntactically valid code diffs instead of brittle text diffs",
          "Automated test fixture synthesizer reproduces runtime exceptions before applying fixes",
          "Strict schema validation for clean integration with enterprise issue trackers",
        ],
        securityPrivacy:
          "Enforces zero PHI prompt egress and immutable compliance audit trails aligned with HIPAA §164.312.",
      },
    },

    {
      id: "frontieratlas",
      shortName: "FrontierAtlas",
      title: "FrontierAtlas — Multi-LLM Intelligence Ingestion & Entity Graph",
      tagline: "High-Throughput Async ETL · 3,000+ Verified Entities",
      category: "Backend & Data",
      badge: "3,000+ Verified Entities",
      year: "Nov 2026",
      featured: false,
      accentColor: "cyan",
      overview:
        "Asynchronous Python 3.12 ingestion & 4-pass entity resolution pipeline indexing 1,000 startups, 1,000 AI products, 1,000 arXiv papers, and 24h live signals.",
      summary: {
        problem:
          "Web intelligence pipelines fail under rate limits (429/413), noisy HTML DOM payloads, and duplicate entity naming across heterogeneous sources.",
        solution:
          "Engineered an AsyncIO + Playwright ingestion engine with a DOM AST purger (~90% payload reduction), Redis Bloom filter + 64-bit SimHash deduplication, and a multi-LLM cascade.",
        result:
          "Cataloged 3,000+ verified entities (100% of arXiv papers matched to GitHub repos) plus 2,165 entity resolution audit logs with >0.88 fuzzy token-sort precision.",
      },
      highlights: [
        "Resilient 4-tier cascade (`Gemini Flash -> Groq Llama 3 -> DeepSeek -> Deterministic Parser`) with token-bucket rate limiting.",
        "4-pass entity resolution engine combining domain parsing, legal suffix normalization, and fuzzy token-sort matching (threshold > 0.88).",
        "Redis Bloom filter (`p < 0.001`) + URL SHA-256 + 64-bit SimHash freshness gate with strict 24-hour news/job timestamp normalization.",
      ],
      techStack: [
        "Python 3.12",
        "AsyncIO HTTP/2",
        "Pydantic v2",
        "Bloom Filters",
        "SimHash",
        "Gemini / Groq / DeepSeek",
        "Playwright",
      ],
      metrics: [
        { label: "Verified Rows", value: "3,000+" },
        { label: "Audit Logs", value: "2,165" },
        { label: "Payload Trim", value: "~90% DOM" },
        { label: "Match Score", value: "> 0.88 Fuzzy" },
      ],
      compliance: [
        "100% Live Source Provenance",
        "Zero Synthetic Records",
        "Pydantic v2 Schema Contracts",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Async Ingestion",
          detail: "HTTP/2 pooling + TLS fingerprint alignment across YC, HF & arXiv",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Bloom & SimHash",
          detail: "Redis Bloom filter + 64-bit SimHash deduplicates URLs & HTML",
          kind: "guard",
        },
        {
          stage: "03",
          title: "4-Tier LLM Cascade",
          detail: "DOM AST purger -> Gemini -> Groq -> DeepSeek -> rule parser",
          kind: "process",
        },
        {
          stage: "04",
          title: "Entity Graph",
          detail: "4-pass resolution links startups, products & GitHub repos",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/frontieratlas-intelligence-graph",
      liveDemoUrl: "https://github.com/at84004630-del/frontieratlas-intelligence-graph",
      demoAvailable: false,
      liveStatusLabel: "DATA ENGINE",
      architectureDetails: {
        architecture:
          "Python 3.12 asynchronous ingestion pipeline orchestrating windowed HTTP/2 fetches, Playwright stealth evaluation, DOM AST pruning, Bloom/SimHash deduplication, and multi-tier structured extraction.",
        keyInnovations: [
          "DOM AST purger strips boilerplate scripts and navigation to cut LLM token overhead by ~90%",
          "4-pass deterministic + fuzzy entity resolution with complete raw-to-canonical audit logs",
          "Token-bucket paced multi-LLM cascade preventing 429 rate-limit failures",
        ],
        securityPrivacy:
          "Strict Pydantic v2 contracts and verifiable provenance linking every cataloged entity to a live upstream endpoint.",
      },
    },

    {
      id: "medisense",
      shortName: "MediSense Edge",
      title: "MediSense Edge — On-Device Snapdragon NPU Clinical AI",
      tagline: "Qualcomm Snapdragon AI Lab Hackathon · 0 KB Cloud Egress",
      category: "Edge AI & Web3",
      badge: "45 TOPS Hexagon NPU",
      year: "Oct 2026",
      featured: false,
      accentColor: "emerald",
      overview:
        "Air-gapped clinical intelligence suite executing INT4/INT8 quantized voice, LLM, vision pathology, and drug interaction models locally on Snapdragon NPU.",
      summary: {
        problem:
          "Rural triage posts and emergency clinics cannot rely on cloud medical AI due to HIPAA/GDPR PHI exposure, network dropouts, and API latency.",
        solution:
          "Deployed quantized models compiled via Qualcomm AI Hub (Whisper Base INT8, Phi-3.5 Mini INT4, ResNet-50/DenseNet-121/YOLOv8 INT8, BioBERT) inside a React 19 + Vite UI.",
        result:
          "Achieved 100% local execution targeting Snapdragon X Elite Hexagon NPU (45 TOPS) with 0 KB cloud data egress.",
      },
      highlights: [
        "Multimodal local stack: Whisper Base (INT8) voice intake, Phi-3.5 Mini (INT4) clinical reasoning, YOLOv8-Medical pathology detection, and CYP450/ASCVD scoring.",
        "Zero cloud dependency ensures continuous availability in offline triage zones and air-gapped hospital environments.",
        "Adaptive light/dark clinical workstation UI engineered in React 19 + TypeScript + Vite.",
      ],
      techStack: [
        "Qualcomm AI Hub",
        "Hexagon NPU",
        "INT4 / INT8 Quantization",
        "React 19",
        "TypeScript",
        "Vite",
        "BioBERT / Whisper",
      ],
      metrics: [
        { label: "Cloud Egress", value: "0 KB" },
        { label: "Target Compute", value: "45 TOPS NPU" },
        { label: "Quantization", value: "INT4 / INT8" },
        { label: "Compliance", value: "Offline HIPAA" },
      ],
      compliance: [
        "Air-Gapped Local Inference",
        "HIPAA / GDPR Offline Compliance",
        "Zero External API Calls",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Voice & Scan Input",
          detail: "Whisper INT8 transcription + medical image ingestion locally",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Hexagon NPU Infer",
          detail: "Phi-3.5 Mini INT4 + ResNet-50 / YOLOv8 INT8 on ARM64",
          kind: "process",
        },
        {
          stage: "03",
          title: "Pharmacology Gate",
          detail: "BioBERT + Framingham ASCVD + CYP450 pairwise risk check",
          kind: "guard",
        },
        {
          stage: "04",
          title: "Clinical Summary",
          detail: "Grad-CAM visual heatmaps & differential readout at 0 KB egress",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/medisense-edge",
      liveDemoUrl: "https://github.com/at84004630-del/medisense-edge",
      demoAvailable: false,
      liveStatusLabel: "EDGE AI",
      architectureDetails: {
        architecture:
          "React 19 + TypeScript desktop/mobile clinical workstation interfacing with local quantized inference pipelines compiled via Qualcomm AI Hub for Snapdragon X Elite NPU.",
        keyInnovations: [
          "Multi-modal edge suite uniting speech, vision pathology, and pharmacology locally",
          "Grad-CAM overlay visualization paired with Framingham ASCVD and CYP450 interaction matrices",
          "Zero-network design eliminating recurring cloud inference tokens",
        ],
        securityPrivacy:
          "100% air-gapped execution means zero bytes of patient data ever traverse an external network.",
      },
    },

    {
      id: "microshield",
      shortName: "MicroShield",
      title: "MicroShield — Parametric Flight Insurance on Solana",
      tagline: "Colosseum Solana Hackathon · Anchor PDAs & Switchboard Oracles",
      category: "Edge AI & Web3",
      badge: "Solana Anchor Protocol",
      year: "Nov 2026",
      featured: false,
      accentColor: "violet",
      overview:
        "Non-custodial Solana parametric flight-delay protocol locking USDC premiums in Program Derived Address (PDA) escrow for instant oracle-triggered payouts.",
      summary: {
        problem:
          "Airline delay insurance requires tedious paperwork, manual claims adjusters, and weeks of settlement lag.",
        solution:
          "Engineered Anchor smart contracts in Rust managing non-custodial PDA escrow vaults wired to Switchboard Oracles and live AviationStack flight telemetry.",
        result:
          "Executes trustless, deterministic USDC claim payouts directly to traveler wallets in seconds upon verified delay thresholds.",
      },
      highlights: [
        "Non-custodial Anchor smart contracts in Rust guarantee users never surrender funds to centralized intermediaries.",
        "Switchboard Oracle verification links live flight delay feeds directly to on-chain payout instructions.",
        "Next.js + TypeScript frontend deployed live on Vercel with Phantom wallet integration.",
      ],
      techStack: [
        "Solana",
        "Rust",
        "Anchor Framework",
        "Switchboard Oracle",
        "USDC",
        "Next.js",
        "TypeScript",
      ],
      metrics: [
        { label: "Network", value: "Solana Devnet" },
        { label: "Escrow", value: "PDA Vaults" },
        { label: "Settlement", value: "Instant USDC" },
        { label: "Oracle", value: "Switchboard" },
      ],
      compliance: [
        "Non-Custodial PDA Escrow",
        "Deterministic Oracle Triggers",
        "Zero Manual Claims",
      ],
      pipeline: [
        {
          stage: "01",
          title: "USDC Escrow Stake",
          detail: "Traveler locks flight policy premium into deterministic PDA",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "Oracle Telemetry",
          detail: "Switchboard Oracle polls AviationStack delay threshold",
          kind: "process",
        },
        {
          stage: "03",
          title: "On-Chain Verify",
          detail: "Anchor program validates flight status & policy window",
          kind: "guard",
        },
        {
          stage: "04",
          title: "Instant Payout",
          detail: "Auto-disburses USDC directly to traveler wallet on-chain",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/MicroShield",
      liveDemoUrl: "https://micro-sheild-test.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "Solana Anchor program managing policy state and PDA escrow accounts, paired with Switchboard Oracle feeds and a Next.js TypeScript client.",
        keyInnovations: [
          "Eliminates subjective claims review with deterministic parametric delay thresholds",
          "Program Derived Address vaults isolate each policy's collateral cleanly on-chain",
          "Sub-second USDC payout settlement on Solana",
        ],
        securityPrivacy:
          "Non-custodial contract permissions ensure only verified oracle threshold proofs or policy expiry paths can move escrow funds.",
      },
    },

    {
      id: "staffpulse",
      shortName: "StaffPulse",
      title: "StaffPulse — Workforce, Split-Shift & Automated Payroll System",
      tagline: "Dart/Flutter + Python/SQL · Biometric & SHA-256 Session Sovereignty",
      category: "Backend & Data",
      badge: "Live · Firebase",
      year: "Nov 2026",
      featured: false,
      accentColor: "indigo",
      overview:
        "24/7 split-shift workforce attendance and automated payroll platform featuring burnout analytics, client-side cryptographic hashing, and instant payslips.",
      summary: {
        problem:
          "Shift-based teams faced time fraud, overnight overtime miscalculations, and employee privacy pushback against centralized biometric cloud storage.",
        solution:
          "Engineered split-shift tracking (8AM–8PM / 8PM–8AM) with normalized relational schemas, SHA-256 attendance verification, and client-side template sovereignty.",
        result:
          "Deployed live on Firebase Hosting, calculating tiered overtime and generating dynamic payslips in under 500ms.",
      },
      highlights: [
        "Split-shift engine handles overnight rollover hours and multi-tier overtime brackets automatically.",
        "Zero-server biometric storage keeps raw facial templates encrypted client-side with SHA-256 session verification.",
        "Deployed live web application backed by parameterized SQL queries preventing injection.",
      ],
      techStack: [
        "Dart / Flutter",
        "Python",
        "SQL / SQLite",
        "SHA-256",
        "Firebase Hosting",
        "Payroll Engine",
      ],
      metrics: [
        { label: "Payslip Gen", value: "< 500ms" },
        { label: "Shift Roster", value: "24/7 Split" },
        { label: "Biometrics", value: "Client-Side" },
        { label: "Deployment", value: "Firebase Live" },
      ],
      compliance: [
        "Zero-Server Biometrics",
        "Parameterized SQL",
        "SHA-256 Attendance Hash",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Split Check-In",
          detail: "Captures Day/Night shift check-ins with local template match",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "SHA-256 Ledger",
          detail: "Generates tamper-evident attendance tokens without raw photo upload",
          kind: "guard",
        },
        {
          stage: "03",
          title: "Overtime Matrix",
          detail: "Computes overnight boundary & penalty tier payroll rules",
          kind: "process",
        },
        {
          stage: "04",
          title: "Instant Payslip",
          detail: "Outputs burnout pulse insights & PDF payslips in <500ms",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/STAFFPULSE",
      liveDemoUrl: "https://staffpulse-hr-2024.web.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · FIREBASE",
      architectureDetails: {
        architecture:
          "Cross-platform workforce client deployed on Firebase with normalized shift/payroll relational schemas and cryptographic attendance hashing.",
        keyInnovations: [
          "Automatic midnight shift rollover calculation across multi-tier pay brackets",
          "Burnout pulse index correlating consecutive overtime shifts with rest windows",
          "Zero-server biometric verification preserving employee privacy",
        ],
        securityPrivacy:
          "Raw facial templates stay strictly on the client device; server payloads contain only SHA-256 verified attendance proofs.",
      },
    },

    {
      id: "palmora",
      shortName: "Palmora AI",
      title: "Palmora AI — Computer Vision Crease Extraction & Reflection Engine",
      tagline: "Morphological CV Pipeline · Ephemeral In-Memory Processing",
      category: "Voice & Full-Stack",
      badge: "Live · Computer Vision",
      year: "Nov 2026",
      featured: false,
      accentColor: "amber",
      overview:
        "Full-stack palmistry exploration app pairing real computer vision crease extraction (Black-Hat morphological filtering) with interactive overlays.",
      summary: {
        problem:
          "Novice novelty apps fabricate arbitrary readings without inspecting actual image quality, lighting, or anatomical palm features.",
        solution:
          "Built a CV quality & segmentation pipeline evaluating Laplacian sharpness, Euclidean distance transforms, and multi-angle Black-Hat crease extraction with honest confidence labels.",
        result:
          "Deployed live on Vercel with interactive polyline overlays (`Heart`, `Head`, `Life`, `Fate`), measurement inspector, and instant in-memory photo disposal.",
      },
      highlights: [
        "Real computer vision pipeline evaluates image sharpness (Laplacian variance), illumination, and ROI before labeling lines as `detected`, `uncertain`, or `not_detected`.",
        "Interactive overlay lets users toggle individual crease polylines, bounding boxes, and curvature ratios.",
        "Ephemeral zero-retention architecture processes uploaded photos strictly in-memory with GDPR/CCPA export & deletion controls.",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Computer Vision",
        "Black-Hat Morphology",
        "Gemini / OpenAI",
        "Canvas Overlay",
      ],
      metrics: [
        { label: "Image Retention", value: "0s Ephemeral" },
        { label: "CV Honesty", value: "Confidence-Gated" },
        { label: "Overlay Modes", value: "4 Crease Layers" },
        { label: "Deployment", value: "Live on Vercel" },
      ],
      compliance: [
        "Ephemeral In-Memory Processing",
        "No Biometric Profiling",
        "GDPR/CCPA Export Controls",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Quality Gate",
          detail: "Checks resolution, illumination & Laplacian sharpness variance",
          kind: "guard",
        },
        {
          stage: "02",
          title: "CV Segmentation",
          detail: "Euclidean distance transform & multi-angle Black-Hat creases",
          kind: "process",
        },
        {
          stage: "03",
          title: "Overlay Inspector",
          detail: "Maps Heart/Head/Life/Fate polylines & curvature ratios",
          kind: "ingest",
        },
        {
          stage: "04",
          title: "Grounded Reading",
          detail: "Synthesizes cultural reflection & discards image from RAM",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del/PALMORA-AI",
      liveDemoUrl: "https://palmora-ai-9bqo.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "Next.js TypeScript frontend paired with an in-memory computer vision pipeline and provider-agnostic LLM reflection engine with deterministic fallback.",
        keyInnovations: [
          "Refuses to hallucinate readings when image blur or lighting degrades crease detection",
          "Interactive feature layer toggles directly over uploaded palm images",
          "Midnight-and-gold responsive UI calibrated across desktop and mobile viewports",
        ],
        securityPrivacy:
          "Zero biometric storage or model training on user uploads; photos are purged from memory immediately after inference.",
      },
    },

    {
      id: "aora",
      shortName: "AORA AI",
      title: "AORA AI — Emotional Intelligence × Web3 Companion",
      tagline: "Colosseum Frontier · 7 AI Modes, RugCheck & On-Chain Memory Vault",
      category: "Voice & Full-Stack",
      badge: "Live · Solana × AI",
      year: "2026",
      featured: false,
      accentColor: "rose",
      overview:
        "Emotionally intelligent AI companion with 7 specialized modes, read-only Solana wallet scam detection, Zen Mode blurring, and AES-256 encrypted IPFS vaults.",
      summary: {
        problem:
          "Users often make impulsive financial exits or enter rug pulls during late-night emotional spirals with zero protective circuit breakers.",
        solution:
          "Built a 7-mode multilingual companion (`English`, `Hinglish`, `Hindi` + 7 regional languages) paired with read-only RugCheck scans, Zen Mode UI blurring, and Solana Memo commitments.",
        result:
          "Deployed live on Vercel with sub-second streaming responses, crisis helpline detection, and AES-256 encrypted IPFS emotional check-ins.",
      },
      highlights: [
        "7 specialized AI modes (`Companion`, `Calm`, `Crypto`, `Focus`, `Motivation`, `Wisdom`, `Existential`) with communication style mirroring.",
        "Zero-trust crypto safety performs read-only Solana wallet & token scam scans via RugCheck.xyz without requiring wallet signing.",
        "AES-256 encrypted emotional check-ins persisted to IPFS (Pinata) with Solana Memo Program commitment proofs.",
      ],
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Solana Memo",
        "RugCheck API",
        "AES-256 / Pinata",
        "Tailwind CSS",
      ],
      metrics: [
        { label: "AI Modes", value: "7 Personas" },
        { label: "Languages", value: "10 Supported" },
        { label: "Wallet Scan", value: "Read-Only Safe" },
        { label: "Vault Crypto", value: "AES-256 + IPFS" },
      ],
      compliance: [
        "Read-Only Wallet Safety",
        "Crisis Helpline Guardrails",
        "Client-Key AES-256 Vault",
      ],
      pipeline: [
        {
          stage: "01",
          title: "Iceberg Subtext",
          detail: "Detects unspoken emotional need, crisis flags & language tone",
          kind: "ingest",
        },
        {
          stage: "02",
          title: "RugCheck & Zen",
          detail: "Runs read-only token risk scan & blurs volatile USD balances",
          kind: "guard",
        },
        {
          stage: "03",
          title: "Streaming Dialogue",
          detail: "Routes across 7 specialized personas in <1s response time",
          kind: "process",
        },
        {
          stage: "04",
          title: "On-Chain Vault",
          detail: "AES-256 encrypts check-in to IPFS + logs Solana Memo streak",
          kind: "output",
        },
      ],
      githubUrl: "https://github.com/at84004630-del",
      liveDemoUrl: "https://aora-ai-two.vercel.app/",
      demoAvailable: true,
      liveStatusLabel: "LIVE · VERCEL",
      architectureDetails: {
        architecture:
          "Next.js TypeScript conversational interface integrating streaming AI mode routers, read-only Solana RPC / RugCheck endpoints, and client-keyed AES-256 Pinata IPFS vaults.",
        keyInnovations: [
          "Global Zen Mode toggle blurs volatile portfolio balances to curb panic trading",
          "Multilingual emotional support across English, Hinglish, Hindi, and 7 Indian languages",
          "Automatic crisis detection injecting verified helplines (iCall, AASRA, Vandrevala)",
        ],
        securityPrivacy:
          "Read-only wallet scanning avoids drainer approvals; memory vault entries are AES-256 encrypted client-side.",
      },
    },
  ] as Project[],

  researchLabs: [
    {
      id: "ecommerce-ab",
      title: "E-Commerce Checkout Funnel & A/B Experimentation",
      subtitle: "50,000-Session Statistical Validation",
      tag: "Experimentation & SciPy",
      summary:
        "Evaluated a 1-Click UPI Checkout + Size-Guide popup against a 4-step control across 50,000 sessions using Chi-Square SRM checks, Two-Proportion Z-Tests, and Welch's t-tests.",
      metrics: ["+23.61% rel CVR lift", "-40.1% checkout time", "p = 2.00e-15"],
      techStack: ["Python", "SciPy", "SQL CTEs", "Pandas", "Seaborn"],
      githubUrl: "https://github.com/at84004630-del/ecommerce-checkout-ab-testing",
    },
    {
      id: "rfm-cohort",
      title: "Customer RFM Segmentation & Cohort Retention",
      subtitle: "Lifecycle & Churn Analytics",
      tag: "SQL & Python Analytics",
      summary:
        "Built customer Recency-Frequency-Monetary scoring and monthly retention cohort matrices to pinpoint drop-off windows and high-LTV retention segments.",
      metrics: ["RFM Scoring", "Monthly Cohorts", "LTV Modeling"],
      techStack: ["SQL", "Python", "Pandas", "Excel"],
      githubUrl: "https://github.com/at84004630-del/customer-rfm-cohort-retention",
    },
    {
      id: "myntra-rto",
      title: "Fashion E-Commerce Sales & Return Rate (RTO) Analytics",
      subtitle: "Revenue Leakage & Margin Diagnostics",
      tag: "Power BI DAX & SQL",
      summary:
        "Analyzed fashion SKU discount elasticity, return-to-origin (RTO) drivers, and net margin recovery across categories using SQL, Python, and Power BI DAX.",
      metrics: ["RTO Attribution", "Discount Elasticity", "DAX Measures"],
      techStack: ["SQL", "Python", "Power BI DAX", "Excel"],
      githubUrl: "https://github.com/at84004630-del/myntra-fashion-returns-analytics",
    },
    {
      id: "rewind-omnipulse",
      title: "Rewind (OmniPulse) — Fire TV Caregiver Memory Receipt",
      subtitle: "Amazon Developer Hackathon 2026 · Track: Fire TV & Alexa+ MCP",
      tag: "FastMCP & Ed25519",
      summary:
        "10-foot Fire TV interface and Alexa+ FastMCP server reassuring seniors with honest, evidence-worded medication receipts backed by Ed25519 hash chains.",
      metrics: ["34/34 PyTest Passed", "24px–72px 10-Foot UI", "7-Day Auto-Purge"],
      techStack: ["Python", "FastAPI", "FastMCP", "Ed25519", "SSE"],
    },
  ] as ResearchLabItem[],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Amity University Online",
      location: "Noida, UP",
      period: "2026 – 2028",
      statusOrGpa: "In Progress",
      details: [
        "Specializing in advanced software engineering, distributed computing, and AI systems architecture.",
        "Applying formal computer science theory directly to production multi-agent and full-stack platforms.",
      ],
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Amity University",
      location: "Lucknow, UP",
      period: "2023 – 2026",
      statusOrGpa: "GPA: 7.50 / 10.0",
      details: [
        "Completed undergraduate degree with focus on software development, databases, and computational theory.",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Software Engineering",
        "Computer Networks",
      ],
    },
    {
      degree: "CBSE Class XII & Class X",
      institution: "Central Academy",
      location: "Lucknow, UP",
      period: "2020 – 2022",
      statusOrGpa: "XII: 69.0% · X: 79.0%",
      details: ["Secondary and senior secondary education with science and computing foundations."],
    },
  ] as EducationItem[],

  honorsAndCertifications: [
    {
      title: "Rank 78 / 1,400 Teams (Top 5.5%) — Catalyst AI Hackathon",
      event: "Catalyst AI Hackathon 2026",
      issuer: "Catalyst AI",
      dateOrBatch: "Nov 2026",
      type: "Hackathon",
      badge: "Top 5.5% Nationwide",
      description:
        "Outperformed 1,320+ engineering teams nationwide with Wellness, evaluated on architectural resilience, clinical conflict guards, and sub-second API latency.",
    },
    {
      title: "National Shortlist — SBI Hackathon @ Global Fintech Fest 2026",
      event: "Global Fintech Fest 2026",
      issuer: "NPCI / FCC / HackCulture",
      dateOrBatch: "2026",
      type: "Hackathon",
      badge: "National Shortlist",
      description:
        "Shortlisted into the Idea Submission phase from thousands of nationwide teams for SAATHI autonomous UPI dispute resolution microservice.",
    },
    {
      title: "Certificate of Completion & Excellence — IBM Bob 2.0 Hackathon",
      event: "IBM Bob 2.0 Hackathon",
      issuer: "Lablab.ai / NativelyAI",
      dateOrBatch: "2026",
      type: "Hackathon",
      badge: "Awarded Certificate",
      certId: "CMULAQ6XC00H7S601WX38KT9U",
      description:
        "Awarded for performance and submitting MedTrace autonomous clinical diagnostics and AST remediation engine.",
    },
    {
      title: "Runner Up — Amiphoria Technical Hackathon 2026",
      event: "Amiphoria 2026",
      issuer: "Amity University",
      dateOrBatch: "2026",
      type: "Hackathon",
      badge: "Runner Up",
      description:
        "Recognized as Runner Up in inter-university rapid software engineering and algorithmic problem-solving competition.",
    },
    {
      title: "NPTEL Certification in Design Thinking",
      event: "NPTEL (Ministry of Education & IIT)",
      issuer: "IIT / Ministry of Education",
      dateOrBatch: "May 2024",
      type: "Certification",
      badge: "Scored 69.0%",
      description:
        "Certified in user-centric system decomposition, creative prototyping, and product architecture heuristics.",
    },
    {
      title: "AI for Business Professionals",
      event: "HP LIFE Professional Learning",
      issuer: "HP LIFE",
      dateOrBatch: "Oct 2025",
      type: "Certification",
      badge: "Verified Cert",
      description:
        "Focused on enterprise AI adoption, ethical governance, and measurable product impact modeling.",
    },
    {
      title: "Climate Conservation & Community Leadership",
      event: "Vartaleap Initiative",
      issuer: "Praveera Socio Cultural Foundation, Lucknow",
      dateOrBatch: "Jan 2024",
      type: "Leadership",
      badge: "Volunteer Lead",
      description:
        "Led community awareness workshops on environmental sustainability and climate conservation in Lucknow.",
    },
  ] as HonorItem[],
};
