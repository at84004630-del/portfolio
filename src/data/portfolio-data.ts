export type ProjectCategory =
  | "AI Apps"
  | "Voice & Web"
  | "Health & Edge"
  | "Finance & Work";

export type CardTone = "coral" | "amber" | "emerald" | "indigo" | "sky" | "rose";

export interface Project {
  id: string;
  name: string;
  shortTag: string;
  category: ProjectCategory;
  recognition?: string;
  tone: CardTone;
  oneLiner: string;
  problem: string;
  whatIBuilt: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface MoreProjectItem {
  id: string;
  title: string;
  kind: string;
  oneLiner: string;
  link?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  note: string;
}

export interface HonorItem {
  title: string;
  org: string;
  year: string;
  detail: string;
  certId?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Abhinav Tripathi",
    role: "Software & AI Engineer",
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
    availability: "Open to full-time roles & internships",
  },

  about: {
    paragraphs: [
      "I'm a computer science graduate student (MCA) from Lucknow who likes building software that actually helps people get work done—without confusing menus or fragile AI guesses.",
      "Over the last year I've built products ranging from client sign-off tools and Hinglish voice apps for construction yards to offline medical assistants and automated UPI banking helpers.",
    ],
    languages: ["English (Fluent)", "Hindi (Native)", "French (Beginner)"],
  },

  skills: [
    {
      name: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "Rust (Anchor)", "Dart"],
    },
    {
      name: "Web & Mobile",
      items: ["Next.js", "React", "Tailwind CSS", "FastAPI", "Framer Motion", "Flutter"],
    },
    {
      name: "AI & Voice",
      items: ["Google Gemini", "LangGraph", "Groq Llama", "Prompt Guardrails", "Voice Speech APIs", "Edge AI (INT8)"],
    },
    {
      name: "Data & Tools",
      items: ["PostgreSQL", "SQLite", "Redis", "Docker", "GitHub Actions", "PyTest & Jest", "Vercel"],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: "briefready",
      name: "BriefReady",
      shortTag: "Client Scoping Studio",
      category: "AI Apps",
      recognition: "CodeAstra India 2026",
      tone: "coral",
      oneLiner:
        "Turns messy client emails, calls, and PDFs into clear project briefs with 60-second client sign-off links.",
      problem:
        "Freelancers and agencies often guess missing project details while AI tools invent promises the client never actually made.",
      whatIBuilt: [
        "Every line in the brief links straight back to the client's exact quote—nothing gets guessed or made up.",
        "Hides personal info like emails and phone numbers before running AI extraction.",
        "Creates shareable 7-day approval cards so clients can confirm scope on mobile without creating an account.",
      ],
      outcome:
        "Live web app supporting 9 file formats plus instant PDF brief, slide deck, and Slack/Linear webhook exports.",
      metrics: [
        { label: "Client Sign-Off", value: "60 sec" },
        { label: "Formats", value: "9 supported" },
        { label: "Deployment", value: "Live" },
      ],
      tech: ["TypeScript", "React", "Gemini & Groq", "Vercel Blob", "PDF Export"],
      githubUrl: "https://github.com/at84004630-del/briefready",
      liveDemoUrl: "https://briefready-opal.vercel.app/",
    },

    {
      id: "pramaan",
      name: "Pramaan (प्रमाण)",
      shortTag: "Voice-to-Challan App",
      category: "Voice & Web",
      recognition: "Scaler × Wispr Flow Hackathon",
      tone: "amber",
      oneLiner:
        "Lets building-material yard workers speak dispatches in Hinglish and creates verified delivery slips in seconds.",
      problem:
        "In noisy, dusty material yards, typing on phones doesn't work and paper slips get lost—causing weeks of payment delays.",
      whatIBuilt: [
        "Understands natural Hinglish speech, local numbers ('saade paanch' → 5.5), and mid-sentence corrections.",
        "Clicking any field on the slip replays the exact second of recorded audio where it was spoken.",
        "Sends a 1-tap WhatsApp confirmation to the buyer and saves a tamper-proof proof link.",
      ],
      outcome:
        "Hit 100% accuracy across evaluation tests with 28/28 automated tests passing.",
      metrics: [
        { label: "Eval Accuracy", value: "100%" },
        { label: "Tests Passed", value: "28 / 28" },
        { label: "Voice Flow", value: "10 sec" },
      ],
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Hinglish NLP", "PWA"],
      githubUrl: "https://github.com/at84004630-del/pramaan",
      liveDemoUrl: "https://pramaan-vert-seven.vercel.app/",
    },

    {
      id: "wellness",
      name: "Wellness",
      shortTag: "Senior Care Companion",
      category: "Health & Edge",
      recognition: "Rank 78 / 1,400 · Catalyst AI",
      tone: "emerald",
      oneLiner:
        "Helps seniors track daily medicines by voice while catching drug conflicts and updating family caregivers.",
      problem:
        "Older adults often juggle complex prescriptions alone and struggle with tiny buttons, while families worry if doses were missed.",
      whatIBuilt: [
        "Simple voice companion where seniors just say 'I took my morning pill, knee feels sore' in one go.",
        "Automatic prescription checker warns caregivers before dangerous drug combinations are saved.",
        "Summarizes 14 days of symptoms and adherence into a quick pre-doctor visit brief.",
      ],
      outcome:
        "Ranked 78th out of 1,400 teams nationwide (Top 5.5%) in the Catalyst AI Hackathon with 22/22 tests passing.",
      metrics: [
        { label: "Hackathon Rank", value: "78 / 1,400" },
        { label: "Percentile", value: "Top 5.5%" },
        { label: "Tests Passed", value: "22 / 22" },
      ],
      tech: ["Next.js", "TypeScript", "Voice UI", "Safety Checks", "Tailwind CSS"],
      githubUrl: "https://github.com/at84004630-del/Wellness",
      liveDemoUrl: "https://wellness-psi-silk.vercel.app/",
    },

    {
      id: "saathi",
      name: "SAATHI",
      shortTag: "Banking Dispute Helper",
      category: "Finance & Work",
      recognition: "SBI Hackathon @ GFF '26 Shortlist",
      tone: "sky",
      oneLiner:
        "Automates failed UPI payment checks so banking customers get clear dispute updates in minutes instead of days.",
      problem:
        "When a UPI transfer fails and money is debited, manual bank log checks normally take 3 to 5 business days.",
      whatIBuilt: [
        "Coordinates specialized AI checks for fraud velocity, transaction logs, and refund rules.",
        "Built a strict rule-checker that blocks any payout that breaks RBI or DPDPA privacy limits.",
        "Streams live step-by-step progress straight to a support dashboard.",
      ],
      outcome:
        "Shortlisted nationally by NPCI, FCC & HackCulture in the SBI Hackathon at Global Fintech Fest 2026.",
      metrics: [
        { label: "Resolution", value: "~4.2 mins" },
        { label: "Recognition", value: "GFF Shortlist" },
        { label: "Compliance", value: "RBI & DPDPA" },
      ],
      tech: ["Python", "FastAPI", "LangGraph", "Gemini", "PostgreSQL", "Docker"],
      githubUrl: "https://github.com/at84004630-del/SAATHI",
    },

    {
      id: "medtrace",
      name: "MedTrace",
      shortTag: "Safe Bug Diagnostics",
      category: "AI Apps",
      recognition: "IBM Bob 2.0 Hackathon Award",
      tone: "indigo",
      oneLiner:
        "Reads healthcare software crash logs, hides patient details, and writes verified code fixes in under 90 seconds.",
      problem:
        "Hospital software bugs need fast fixes, but sending raw logs to cloud AI can leak private patient data.",
      whatIBuilt: [
        "Scrubs all patient identifiers before any error trace is analyzed.",
        "Generates syntax-safe code patches and writes regression tests automatically.",
        "Verified via automated Docker test suites with zero patient data logged.",
      ],
      outcome:
        "Awarded Certificate of Completion & Excellence at IBM Bob 2.0 Hackathon with 16/16 integration tests passing.",
      metrics: [
        { label: "Fix Time", value: "< 90 sec" },
        { label: "Tests Passed", value: "16 / 16" },
        { label: "Data Leak", value: "0 KB" },
      ],
      tech: ["TypeScript", "Python", "PyTest", "Docker", "HIPAA Safe"],
      githubUrl: "https://github.com/at84004630-del/MedTrace",
      liveDemoUrl: "https://medtrace-ai.vercel.app/",
    },

    {
      id: "medisense",
      name: "MediSense Edge",
      shortTag: "Offline Clinical AI",
      category: "Health & Edge",
      recognition: "Qualcomm Snapdragon AI Lab",
      tone: "emerald",
      oneLiner:
        "Runs medical voice notes, scan highlights, and drug safety checks 100% offline on Snapdragon laptops.",
      problem:
        "Rural clinics and ambulances often lose internet access and cannot send sensitive scans to cloud servers.",
      whatIBuilt: [
        "Packaged compact quantized speech, medical vision, and text models to run locally on the laptop's NPU.",
        "Shows visual heatmap overlays on scans and checks drug-to-drug interactions completely offline.",
      ],
      outcome:
        "Delivers real-time triage assistance with 0 KB sent over the internet.",
      metrics: [
        { label: "Cloud Upload", value: "0 KB" },
        { label: "Hardware", value: "45 TOPS NPU" },
        { label: "Mode", value: "100% Offline" },
      ],
      tech: ["Qualcomm AI Hub", "React 19", "TypeScript", "Vite", "Edge Models"],
      githubUrl: "https://github.com/at84004630-del/medisense-edge",
    },

    {
      id: "microshield",
      name: "MicroShield",
      shortTag: "Flight Delay Payouts",
      category: "Finance & Work",
      recognition: "Colosseum Solana Hackathon",
      tone: "indigo",
      oneLiner:
        "Pays flight delay insurance automatically to traveler wallets without claim forms or waiting.",
      problem:
        "Traditional travel insurance takes weeks of paperwork and manual claim reviews after a delayed flight.",
      whatIBuilt: [
        "Wrote Solana smart contracts that hold policy funds safely in escrow.",
        "Connected live flight-status feeds to release USDC payouts the moment a delay threshold is verified.",
      ],
      outcome:
        "Live demo deployed on Vercel executing instant, paperless test payouts on Solana Devnet.",
      metrics: [
        { label: "Claims Form", value: "None" },
        { label: "Payouts", value: "Instant USDC" },
        { label: "Chain", value: "Solana" },
      ],
      tech: ["Solana", "Rust", "Anchor", "Next.js", "TypeScript"],
      githubUrl: "https://github.com/at84004630-del/MicroShield",
      liveDemoUrl: "https://micro-sheild-test.vercel.app/",
    },

    {
      id: "staffpulse",
      name: "StaffPulse",
      shortTag: "Shift & Payroll Manager",
      category: "Finance & Work",
      recognition: "Live on Firebase",
      tone: "rose",
      oneLiner:
        "Tracks 24/7 day/night staff shifts, private attendance check-ins, and generates instant monthly payslips.",
      problem:
        "Split-shift workplaces struggle with overnight overtime math, buddy punching, and employee privacy concerns.",
      whatIBuilt: [
        "Built automatic day/night split-shift tracking with accurate overtime rules.",
        "Hashes check-in proofs on the device so raw photos never sit on a central server.",
      ],
      outcome:
        "Live web app generating itemized payslips in under half a second.",
      metrics: [
        { label: "Payslip Gen", value: "< 500ms" },
        { label: "Shifts", value: "24/7 Split" },
        { label: "Hosting", value: "Live" },
      ],
      tech: ["Flutter", "Dart", "Python", "SQL", "Firebase"],
      githubUrl: "https://github.com/at84004630-del/STAFFPULSE",
      liveDemoUrl: "https://staffpulse-hr-2024.web.app/",
    },
  ] as Project[],

  moreProjects: [
    {
      id: "frontieratlas",
      title: "FrontierAtlas",
      kind: "Data Pipeline",
      oneLiner:
        "Async Python pipeline that gathers and deduplicates 3,000+ startups, AI tools, and research papers.",
      link: "https://github.com/at84004630-del/frontieratlas-intelligence-graph",
    },
    {
      id: "palmora",
      title: "Palmora AI",
      kind: "Computer Vision",
      oneLiner:
        "Extracts palm crease overlays in-memory with zero photo storage and honest confidence labels.",
      link: "https://palmora-ai-9bqo.vercel.app/",
    },
    {
      id: "aora",
      title: "AORA AI",
      kind: "AI Companion",
      oneLiner:
        "Multilingual emotional wellness companion with read-only Solana token safety checks.",
      link: "https://aora-ai-two.vercel.app/",
    },
    {
      id: "ab-testing",
      title: "Checkout Funnel A/B Experiment",
      kind: "Analytics",
      oneLiner:
        "50,000-session statistical test comparing 1-Click UPI checkout vs 4-step checkout (+23.6% lift).",
      link: "https://github.com/at84004630-del/ecommerce-checkout-ab-testing",
    },
    {
      id: "rfm",
      title: "Customer RFM & Cohort Retention",
      kind: "Analytics",
      oneLiner:
        "SQL & Python customer retention cohorts and lifetime value segmentation.",
      link: "https://github.com/at84004630-del/customer-rfm-cohort-retention",
    },
    {
      id: "rto",
      title: "Fashion Returns (RTO) Analytics",
      kind: "Analytics",
      oneLiner:
        "Power BI DAX, SQL & Python breakdown of discount elasticity and return drivers.",
      link: "https://github.com/at84004630-del/myntra-fashion-returns-analytics",
    },
    {
      id: "rewind",
      title: "Rewind (OmniPulse)",
      kind: "Fire TV · Hackathon",
      oneLiner:
        "10-foot Fire TV & Alexa+ memory aid for seniors backed by 34 passing PyTest checks.",
    },
  ] as MoreProjectItem[],

  honors: [
    {
      title: "Rank 78 / 1,400 Teams (Top 5.5%)",
      org: "Catalyst AI Hackathon",
      year: "2026",
      detail: "Recognized nationwide for Wellness clinical safety & API reliability.",
    },
    {
      title: "National Shortlist — SBI Hackathon",
      org: "Global Fintech Fest (NPCI & FCC)",
      year: "2026",
      detail: "Selected into the Idea Submission phase for SAATHI UPI dispute automation.",
    },
    {
      title: "Certificate of Excellence",
      org: "IBM Bob 2.0 Hackathon",
      year: "2026",
      detail: "Awarded for building MedTrace safe incident diagnostics.",
      certId: "CMULAQ6XC00H7S601WX38KT9U",
    },
    {
      title: "Runner Up — Amiphoria Tech Fest",
      org: "Amity University",
      year: "2026",
      detail: "Inter-university rapid software engineering competition.",
    },
    {
      title: "Design Thinking & AI Certifications",
      org: "NPTEL (IIT) & HP LIFE",
      year: "2024–2025",
      detail: "Certified in Design Thinking (69%) and AI for Business Professionals.",
    },
  ] as HonorItem[],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      school: "Amity University Online",
      period: "2026 – 2028",
      note: "In progress · Distributed systems & software engineering",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Amity University, Lucknow",
      period: "2023 – 2026",
      note: "GPA 7.50 / 10.0 · DSA, OOP, DBMS, Operating Systems",
    },
  ] as EducationItem[],
};
