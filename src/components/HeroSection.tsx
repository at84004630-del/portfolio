"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio-data";
import { updateSpotlight } from "@/lib/ui-tokens";
import { ProjectVisual } from "./ProjectVisual";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Sparkles,
  Trophy,
} from "lucide-react";

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenProject: (project: Project) => void;
}

const SHOWCASE_PROMPTS: Record<string, string> = {
  briefready: "Turn messy client emails into a clear brief with a 60s sign-off link",
  pramaan: "Let yard workers speak Hinglish dispatches and verify deliveries on WhatsApp",
  wellness: "Help seniors track medicines by voice while guarding against drug conflicts",
  saathi: "Resolve failed UPI payment disputes in minutes under RBI rules",
};

const SHOWCASE_IDS = ["briefready", "pramaan", "wellness", "saathi"];

const MARQUEE_ITEMS = [
  "Rank 78 / 1,400 · Catalyst AI",
  "National Shortlist · SBI Hackathon @ GFF '26",
  "Certificate of Excellence · IBM Bob 2.0",
  "Runner Up · Amiphoria 2026",
  "Qualcomm Snapdragon AI Lab",
  "Scaler × Wispr Flow Hackathon",
  "Solana Colosseum Hackathon",
  "CodeAstra India 2026",
];

export function HeroSection({ onOpenResume, onOpenProject }: HeroSectionProps) {
  const [selectedId, setSelectedId] = useState(SHOWCASE_IDS[0]);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const showcaseProjects = SHOWCASE_IDS.map(
    (id) => PORTFOLIO_DATA.projects.find((p) => p.id === id)!
  ).filter(Boolean);

  const activeProject =
    showcaseProjects.find((p) => p.id === selectedId) || showcaseProjects[0];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 overflow-hidden lovable-aura">
      <div className="absolute inset-0 dot-pattern-fade pointer-events-none -z-10" />
      <div className="absolute inset-0 paper-grain pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Bold Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-4xl mx-auto space-y-6"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-[#181716]/90 border border-stone-200/90 dark:border-stone-800 text-xs font-medium text-stone-700 dark:text-stone-300 shadow-xs backdrop-blur-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PORTFOLIO_DATA.personal.availability} · Lucknow, India</span>
          </div>

          {/* Oversized Typographic Contrast Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-extrabold tracking-[-0.03em] text-zinc-900 dark:text-stone-50 leading-[1.06]">
            I build software that makes complex work feel{" "}
            <span className="relative inline-block">
              <span className="font-serif-display italic font-normal bg-gradient-to-r from-[#EA580C] via-[#E11D48] to-[#6366F1] bg-clip-text text-transparent tracking-normal pr-1">
                effortless.
              </span>
              <svg
                viewBox="0 0 210 14"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full h-3 text-[#EA580C]/80 dark:text-[#FB923C]/80"
              >
                <motion.path
                  d="M3 10.5C58 3.5 142 2.5 207 8.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                />
              </svg>
            </span>
          </h1>

          {/* Simple Human Intro */}
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto leading-relaxed pt-1">
            Hi, I&apos;m Abhinav — a computer science grad student turning messy real-world workflows into fast, reliable web &amp; AI apps.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 dark:hover:bg-white shadow-lg shadow-zinc-900/15 transition-all hover:-translate-y-0.5"
            >
              <span>See my work</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-white/95 dark:bg-[#181716] text-zinc-900 dark:text-stone-100 border border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 shadow-xs transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" />
              <span>View resume</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium text-stone-600 dark:text-stone-300 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600 dark:text-emerald-400">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{PORTFOLIO_DATA.personal.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Signature Gradient-Bezel Studio Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-12 sm:mt-14 relative"
        >
          {/* Ambient Multi-Color Studio Glow */}
          <div className="absolute -inset-4 rounded-[2.2rem] studio-halo blur-2xl opacity-80 pointer-events-none -z-10" />

          {/* Switcher + Idea Prompt Bar */}
          <div className="flex flex-col items-center gap-3 mb-5">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white/90 dark:bg-[#181716]/90 border border-stone-200/90 dark:border-stone-800 backdrop-blur-md shadow-sm">
              {showcaseProjects.map((proj) => {
                const isSelected = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white dark:text-zinc-900"
                        : "text-stone-600 dark:text-stone-300 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-dock-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-stone-100 -z-10 shadow-xs"
                      />
                    )}
                    <span>{proj.name}</span>
                    {proj.liveDemoUrl && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? "bg-emerald-400" : "bg-emerald-500"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl sm:rounded-full bg-white/85 dark:bg-[#181716]/85 border border-stone-200/80 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 max-w-full sm:max-w-xl text-left sm:text-center shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FB923C] shrink-0" />
                <span className="min-w-0 whitespace-normal leading-snug">
                  &ldquo;{SHOWCASE_PROMPTS[activeProject.id]}&rdquo;
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 1.5px Gradient Bezel Framing the Interactive Showcase */}
          <div className="p-[1.5px] rounded-[26px] gradient-bezel shadow-2xl shadow-zinc-900/10 dark:shadow-black/50">
            <div
              onPointerMove={updateSpotlight}
              className="spotlight-surface rounded-[24.5px] bg-white dark:bg-[#161514] overflow-hidden"
            >
              {/* Window Top Chrome */}
              <div className="relative z-10 flex items-center justify-between px-5 py-3 border-b border-stone-100 dark:border-stone-800/80 bg-stone-50/80 dark:bg-[#131211]">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/85" />
                  </div>
                  <span className="ml-2 text-xs font-medium text-stone-500 dark:text-stone-400">
                    {activeProject.name} — {activeProject.shortTag}
                  </span>
                </div>

                {activeProject.recognition && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20">
                    <Sparkles className="w-3 h-3" />
                    <span>{activeProject.recognition}</span>
                  </span>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  <div className="lg:col-span-7 p-4 sm:p-6">
                    <ProjectVisual project={activeProject} size="hero" />
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 lg:pl-2 space-y-5">
                    <div className="space-y-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                        {activeProject.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                        {activeProject.name}
                      </h2>
                      <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
                        {activeProject.oneLiner}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {activeProject.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-900/80 border border-stone-200/70 dark:border-stone-800"
                        >
                          <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white leading-tight">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-stone-500 dark:text-stone-400 leading-tight mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {activeProject.liveDemoUrl && (
                        <a
                          href={activeProject.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
                        >
                          <span>Open live app</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenProject(activeProject)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-zinc-900 dark:text-stone-100 transition-colors cursor-pointer"
                      >
                        <span>How it works</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Smooth Recognition Marquee Strip */}
        <div className="mt-10 marquee-wrapper marquee-mask overflow-hidden py-2">
          <div className="animate-marquee flex items-center gap-3">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-[#181716]/85 border border-stone-200/80 dark:border-stone-800/90 text-xs font-medium text-stone-700 dark:text-stone-300 whitespace-nowrap shadow-2xs"
              >
                <Trophy className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FB923C] shrink-0" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
