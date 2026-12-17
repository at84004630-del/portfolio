"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio-data";
import { ProjectVisual } from "./ProjectVisual";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Sparkles,
} from "lucide-react";

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenProject: (project: Project) => void;
}

const SHOWCASE_IDS = ["briefready", "pramaan", "wellness", "saathi"];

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
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden lovable-aura">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Clean Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto space-y-6"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-[#1A1918]/80 border border-stone-200/90 dark:border-stone-800 text-xs font-medium text-stone-700 dark:text-stone-300 shadow-xs backdrop-blur-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PORTFOLIO_DATA.personal.availability} · Lucknow, India</span>
          </div>

          {/* Expressive Serif + Sans Headline */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 dark:text-stone-50 leading-[1.08]">
            I build software that makes complex work feel{" "}
            <span className="font-serif-display italic font-normal text-[#EA580C] dark:text-[#FB923C] tracking-normal">
              effortless.
            </span>
          </h1>

          {/* Plain-English Subtitle */}
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Hi, I&apos;m Abhinav — a computer science grad student turning messy real-world workflows into fast, reliable web &amp; AI apps.
          </p>

          {/* Clean Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 dark:hover:bg-white shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span>See my work</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-white dark:bg-[#1A1918] text-zinc-900 dark:text-stone-100 border border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 shadow-xs transition-all hover:-translate-y-0.5 cursor-pointer"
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

        {/* Lovable-Style Interactive Product Showcase Dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-12 sm:mt-14"
        >
          {/* App Switcher Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            {showcaseProjects.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedId(proj.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-zinc-900 text-white dark:bg-stone-100 dark:text-zinc-900 shadow-sm"
                      : "bg-white/80 dark:bg-[#1A1918]/80 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-stone-300"
                  }`}
                >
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

          {/* Interactive Studio Window */}
          <div className="rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800 studio-card overflow-hidden">
            {/* Minimal Window Top Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-stone-100 dark:border-stone-800/80 bg-stone-50/70 dark:bg-[#161514]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-700" />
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
                className="grid grid-cols-1 lg:grid-cols-12 items-center"
              >
                {/* Left Mini UI Preview */}
                <div className="lg:col-span-7 p-4 sm:p-6">
                  <ProjectVisual project={activeProject} size="hero" />
                </div>

                {/* Right Plain-English Summary */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:pl-2 space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                      {activeProject.category}
                    </span>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                      {activeProject.name}
                    </h2>
                    <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
                      {activeProject.oneLiner}
                    </p>
                  </div>

                  {/* 3 Clean Metrics */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {activeProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-900/80 border border-stone-200/70 dark:border-stone-800"
                      >
                        <div className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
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
        </motion.div>
      </div>
    </section>
  );
}
