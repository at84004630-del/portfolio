"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA, ProjectCategory } from "@/data/portfolio-data";
import { handleSpotlightMove } from "@/lib/ui-tokens";
import {
  ArrowRight,
  FileText,
  Mail,
  MapPin,
  Check,
  Copy,
  Terminal,
  Activity,
  Cpu,
  ExternalLink,
  Play,
  Phone,
  Sparkles,
} from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./Icons";

interface HeroSectionProps {
  onSelectCategory: (cat: ProjectCategory | "All") => void;
  onOpenResume: () => void;
  onOpenCommand: () => void;
}

type ConsoleTab = "telemetry" | "pipeline" | "shell";

const PIPELINE_STEPS = [
  { id: "ingest", label: "01. Ingest & PII Mask", detail: "Sanitize client/patient/UPI input locally" },
  { id: "route", label: "02. Multi-LLM / State Engine", detail: "Gemini -> Groq cascade or LangGraph router" },
  { id: "verify", label: "03. Deterministic Guardrail", detail: "Verbatim quote lock / RBI & HIPAA veto" },
  { id: "commit", label: "04. Signed Output", detail: "SHA-256 ledger / SSE stream / 60s card" },
];

const INITIAL_TERMINAL_LOG = [
  { cmd: "whoami", out: "abhinav-tripathi :: AI & Systems Engineer (MCA @ Amity Online)" },
  { cmd: "awards --verified", out: "[1] Catalyst AI Rank 78/1400 (Top 5.5%)  [2] SBI GFF '26 Shortlist  [3] IBM Bob 2.0 Cert" },
];

export function HeroSection({
  onSelectCategory,
  onOpenResume,
  onOpenCommand,
}: HeroSectionProps) {
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>("telemetry");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [activeSimStep, setActiveSimStep] = useState<number>(0);
  const [isSimRunning, setIsSimRunning] = useState(false);

  const [terminalLogs, setTerminalLogs] = useState(INITIAL_TERMINAL_LOG);
  const [terminalInput, setTerminalInput] = useState("");

  const activeMode = PORTFOLIO_DATA.heroModes[activeModeIdx];

  const handleCopy = (field: "email" | "phone", val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const runPipelineSimulation = () => {
    if (isSimRunning) return;
    setIsSimRunning(true);
    setActiveSimStep(0);
    [1, 2, 3].forEach((step, idx) => {
      setTimeout(() => {
        setActiveSimStep(step);
        if (idx === 2) setIsSimRunning(false);
      }, (idx + 1) * 480);
    });
  };

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setTerminalLogs([]);
      setTerminalInput("");
      return;
    }

    let out = "";
    if (cmd === "help") {
      out = "Commands: whoami | projects | awards | stack | links | clear";
    } else if (cmd.startsWith("whoami")) {
      out = "Abhinav Tripathi · Lucknow, India · Python, TypeScript, Java, Rust · Open to SDE / AI Roles";
    } else if (cmd.startsWith("projects")) {
      out = "Live Flagships: BriefReady, Pramaan, Wellness, MedTrace, MicroShield, StaffPulse, Palmora, AORA + SAATHI, FrontierAtlas, MediSense Edge";
    } else if (cmd.startsWith("awards")) {
      out = "Catalyst AI Rank 78/1,400 (Top 5.5%) | SBI Hackathon @ GFF 2026 Shortlist | IBM Bob 2.0 Cert | Amiphoria Runner Up";
    } else if (cmd.startsWith("stack")) {
      out = "Python 3.12 (FastAPI/LangGraph/AsyncIO) · Next.js 16 / TS · PostgreSQL / Redis · Docker · Qualcomm AI Hub · Solana Anchor";
    } else if (cmd.startsWith("links")) {
      out = `github.com/${PORTFOLIO_DATA.personal.githubHandle} | ${PORTFOLIO_DATA.personal.email} | ${PORTFOLIO_DATA.personal.phone}`;
    } else {
      out = `Unknown command '${cmd}'. Try 'help', 'projects', 'awards', 'stack', or 'clear'.`;
    }

    setTerminalLogs((prev) => [...prev.slice(-4), { cmd: rawCmd.trim(), out }]);
    setTerminalInput("");
  };

  const handleJumpToMatchingProjects = () => {
    onSelectCategory(activeMode.focusCategory);
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-blueprint-grid border-b border-slate-200/70 dark:border-slate-800/70">
      {/* Subtle architectural gradient wash */}
      <div className="absolute -top-32 left-1/4 w-[520px] h-[360px] bg-gradient-to-tr from-indigo-500/12 via-cyan-500/10 to-transparent blur-3xl rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/6 w-[420px] h-[300px] bg-gradient-to-tl from-emerald-500/8 via-blue-500/8 to-transparent blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Positioning & Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status + Quick Shortcut */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>{PORTFOLIO_DATA.personal.availability}</span>
              </div>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-[11px] font-mono text-slate-600 dark:text-slate-400 hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-indigo-500 dark:text-cyan-400" />
                <span>Press Ctrl+K to navigate</span>
              </button>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400 font-semibold">
                {"// SYSTEMS_PORTFOLIO · LUCKNOW, IN · MCA '28"}
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Building{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 dark:from-indigo-400 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent">
                  Deterministic AI
                </span>{" "}
                &amp; Resilient Backends.
              </h1>
            </div>

            {/* Interactive Specialization Lens Switcher */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Engineering focus areas">
                {PORTFOLIO_DATA.heroModes.map((mode, idx) => {
                  const isActive = idx === activeModeIdx;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveModeIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                        isActive
                          ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white shadow-xs"
                          : "bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/90 backdrop-blur-md space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-indigo-600 dark:text-cyan-300">
                      {activeMode.headlineTag}
                    </span>
                    <button
                      type="button"
                      onClick={handleJumpToMatchingProjects}
                      className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Filter {activeMode.focusCategory}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeMode.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeMode.highlights.map((h) => (
                      <span
                        key={h.label}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/90 text-xs font-mono border border-slate-200/80 dark:border-slate-700/70"
                      >
                        <span className="text-slate-500 dark:text-slate-400">{h.label}:</span>
                        <strong className="text-slate-900 dark:text-white">{h.value}</strong>
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 rounded-xl shadow-md shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore 11 Flagship Systems</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl border border-slate-300 dark:border-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <span>Resume &amp; Cover Letter</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </a>
            </div>

            {/* Quick Metadata & 1-Click Copy Row */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400" />
                <span>{PORTFOLIO_DATA.personal.location}</span>
              </span>

              <button
                type="button"
                onClick={() => handleCopy("email", PORTFOLIO_DATA.personal.email)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer"
                title="Copy email"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>{PORTFOLIO_DATA.personal.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy("phone", PORTFOLIO_DATA.personal.phone)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer"
                title="Copy phone number"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">Copied Phone</span>
                  </>
                ) : (
                  <>
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono">{PORTFOLIO_DATA.personal.phone}</span>
                  </>
                )}
              </button>

              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/70 hover:border-slate-400 dark:hover:border-slate-600 border border-slate-200/80 dark:border-slate-800 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/70 hover:border-blue-400 border border-slate-200/80 dark:border-slate-800 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-blue-500" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive Engineering Telemetry Console */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div
              onPointerMove={handleSpotlightMove}
              className="spotlight-card rounded-2xl bg-white/95 dark:bg-[#0b1120]/95 border border-slate-200/90 dark:border-slate-800/90 shadow-xl overflow-hidden backdrop-blur-xl"
            >
              {/* Console Top Chrome */}
              <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    abhinav@systems:~
                  </span>
                </div>

                {/* Console Tabs */}
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/80">
                  {(
                    [
                      { id: "telemetry", label: "Telemetry", icon: Activity },
                      { id: "pipeline", label: "Flow", icon: Cpu },
                      { id: "shell", label: "CLI", icon: Terminal },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = consoleTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setConsoleTab(tab.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-white dark:bg-slate-950 text-indigo-600 dark:text-cyan-300 shadow-xs"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Console Body */}
              <div className="relative z-10 p-5 min-h-[340px] flex flex-col justify-between">
                {consoleTab === "telemetry" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Verified Engineering Scorecard
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        ALL SYSTEMS LIVE
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800">
                        <div className="text-xl font-extrabold font-mono tabular-nums text-indigo-600 dark:text-cyan-300">
                          78 / 1,400
                        </div>
                        <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          Catalyst AI (Top 5.5%)
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          Wellness · 22/22 tests
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800">
                        <div className="text-xl font-extrabold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                          GFF &apos;26
                        </div>
                        <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          SBI National Shortlist
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          SAATHI · 4.2m UPI triage
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800">
                        <div className="text-xl font-extrabold font-mono tabular-nums text-amber-600 dark:text-amber-300">
                          100% Eval
                        </div>
                        <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          Pramaan Voice Ledger
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          28/28 tests · SHA-256 chain
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800">
                        <div className="text-xl font-extrabold font-mono tabular-nums text-violet-600 dark:text-violet-300">
                          3,000+
                        </div>
                        <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          FrontierAtlas Graph
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          Multi-LLM + Bloom ETL
                        </div>
                      </div>
                    </div>

                    {/* Live Deployment Quick Launcher */}
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                        Latest Live Production Deployments
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { name: "BriefReady", url: "https://briefready-opal.vercel.app/" },
                          { name: "Pramaan", url: "https://pramaan-vert-seven.vercel.app/" },
                          { name: "Wellness", url: "https://wellness-psi-silk.vercel.app/" },
                          { name: "MedTrace", url: "https://medtrace-ai.vercel.app/" },
                        ].map((app) => (
                          <a
                            key={app.name}
                            href={app.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-cyan-300 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>{app.name}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {consoleTab === "pipeline" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Core Architectural Pattern
                      </span>
                      <button
                        type="button"
                        onClick={runPipelineSimulation}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>{isSimRunning ? "Tracing..." : "Simulate Run"}</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {PIPELINE_STEPS.map((step, i) => {
                        const isActive = activeSimStep === i;
                        const isCompleted = activeSimStep > i;
                        return (
                          <div
                            key={step.id}
                            onClick={() => setActiveSimStep(i)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer ${
                              isActive
                                ? "bg-indigo-50/90 dark:bg-indigo-950/40 border-indigo-400 dark:border-cyan-400/60 shadow-xs"
                                : isCompleted
                                ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300/70 dark:border-emerald-800/60"
                                : "bg-slate-50/70 dark:bg-slate-900/70 border-slate-200/70 dark:border-slate-800"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">
                                {step.label}
                              </span>
                              <span
                                className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                                  isActive
                                    ? "bg-indigo-600 text-white"
                                    : isCompleted
                                    ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                                    : "bg-slate-200/80 dark:bg-slate-800 text-slate-500"
                                }`}
                              >
                                {isActive ? "ACTIVE" : isCompleted ? "PASSED" : "READY"}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                              {step.detail}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {consoleTab === "shell" && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div className="space-y-2.5 font-mono text-[11px] max-h-[210px] overflow-y-auto pr-1">
                      {terminalLogs.length === 0 ? (
                        <div className="text-slate-400 italic">
                          Terminal cleared. Click a command below or type &apos;help&apos;.
                        </div>
                      ) : (
                        terminalLogs.map((entry, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <div className="text-indigo-600 dark:text-cyan-400">
                              <span className="text-emerald-500">$</span> {entry.cmd}
                            </div>
                            <div className="text-slate-700 dark:text-slate-300 pl-3 leading-relaxed">
                              {entry.out}
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <div className="flex flex-wrap gap-1.5">
                        {["projects", "awards", "stack", "links", "clear"].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => executeCommand(preset)}
                            className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 text-[10px] font-mono text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 cursor-pointer"
                          >
                            {preset}
                          </button>
                        ))}
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          executeCommand(terminalInput);
                        }}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      >
                        <span className="font-mono text-xs text-emerald-500 font-bold">$</span>
                        <input
                          type="text"
                          value={terminalInput}
                          onChange={(e) => setTerminalInput(e.target.value)}
                          placeholder="Type help, projects, awards..."
                          aria-label="Interactive portfolio terminal"
                          className="w-full bg-transparent text-xs font-mono text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
                        />
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
