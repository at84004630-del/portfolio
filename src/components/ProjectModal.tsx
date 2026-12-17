"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Project } from "@/data/portfolio-data";
import { ACCENT_TOKENS, PIPELINE_KIND_META } from "@/lib/ui-tokens";
import { ProjectVisual } from "./ProjectVisual";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Layers,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasMultiple?: boolean;
}

function ProjectModalDialog({
  project,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: {
  project: Project;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasMultiple: boolean;
}) {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-4xl rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col"
      >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-cyan-300 border border-indigo-200 dark:border-indigo-800/60">
                  {project.category}
                </span>
                {project.badge && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
                    {project.badge}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {hasMultiple && onPrev && onNext && (
                  <div className="flex items-center gap-1 mr-2">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous project"
                      title="Previous project (Left arrow)"
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next project"
                      title="Next project (Right arrow)"
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              {/* Architectural Visual Banner */}
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <ProjectVisual project={project} compact={false} />
              </div>

              {/* Title + Tagline */}
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-indigo-600 dark:text-cyan-400 mt-1">
                  {project.tagline}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Interactive Pipeline Inspector */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Interactive System Pipeline (Click a Stage)
                  </h4>
                  <span className="text-[11px] font-mono text-slate-400">
                    4-Stage Flow
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  {project.pipeline.map((stage, idx) => {
                    const isSelected = idx === selectedStageIdx;
                    const kindMeta = PIPELINE_KIND_META[stage.kind];
                    return (
                      <button
                        key={stage.stage}
                        type="button"
                        onClick={() => setSelectedStageIdx(idx)}
                        className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 shadow-xs"
                            : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-400"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[10px] font-mono text-slate-400">
                            {stage.stage}
                          </span>
                          <span
                            className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${kindMeta.pillClass}`}
                          >
                            {kindMeta.label}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between gap-1">
                          <span className="truncate">{stage.title}</span>
                          {idx < project.pipeline.length - 1 && (
                            <ArrowRight className="w-3 h-3 text-slate-400 shrink-0 hidden sm:inline" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {project.pipeline[selectedStageIdx] && (
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-200">
                    <span className="font-mono font-bold text-indigo-600 dark:text-cyan-300 mr-2">
                      [{project.pipeline[selectedStageIdx].stage} ·{" "}
                      {project.pipeline[selectedStageIdx].title}]
                    </span>
                    {project.pipeline[selectedStageIdx].detail}
                  </div>
                )}
              </div>

              {/* Problem / Solution / Result */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                  <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-1.5">
                    The Problem
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.summary.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                  <span className="text-xs font-bold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider block mb-1.5">
                    The Architecture
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.summary.solution}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1.5">
                    Verified Impact
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.summary.result}
                  </p>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center"
                  >
                    <div
                      className={`text-sm sm:text-base font-extrabold font-mono tabular-nums ${
                        ACCENT_TOKENS[project.accentColor].statText
                      }`}
                    >
                      {m.value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Engineering Details */}
              <div className="space-y-3 p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                  <span>System Architecture &amp; Innovations</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.architectureDetails.architecture}
                </p>

                <ul className="space-y-1.5 pt-1 text-xs text-slate-600 dark:text-slate-300">
                  {project.architectureDetails.keyInnovations.map((inv, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{inv}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Security &amp; Compliance Guardrails</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {project.architectureDetails.securityPrivacy}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.compliance.map((c) => (
                      <span
                        key={c}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Stack &amp; Tooling
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-medium border border-slate-200 dark:border-slate-700/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                </a>

                {project.demoAvailable && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live App</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Close (Esc)
              </button>
            </div>
      </motion.div>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  hasMultiple = false,
}: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectModalDialog
          key={project.id}
          project={project}
          onClose={onClose}
          onPrev={onPrev}
          onNext={onNext}
          hasMultiple={hasMultiple}
        />
      )}
    </AnimatePresence>
  );
}
