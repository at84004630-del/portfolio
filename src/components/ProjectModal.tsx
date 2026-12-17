"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Project } from "@/data/portfolio-data";
import { ProjectVisual } from "./ProjectVisual";
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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
      aria-label={project.name}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 w-full max-w-2xl rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#EA580C] dark:text-[#FB923C]">
              {project.category}
            </span>
            {project.recognition && (
              <>
                <span className="text-stone-300 dark:text-stone-700">·</span>
                <span className="text-xs font-medium text-stone-600 dark:text-stone-300">
                  {project.recognition}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1">
            {hasMultiple && onPrev && onNext && (
              <div className="flex items-center gap-1 mr-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Story Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <ProjectVisual project={project} size="modal" />

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {project.name}
            </h3>
            <p className="text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {project.oneLiner}
            </p>
          </div>

          {/* 3 Clean Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-900/80 border border-stone-200/70 dark:border-stone-800 text-center"
              >
                <div className="text-base font-bold text-zinc-900 dark:text-white">
                  {m.value}
                </div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Why I Built It */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              The Problem
            </h4>
            <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* What I Built */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              How It Works
            </h4>
            <ul className="space-y-2">
              {project.whatIBuilt.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Result */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
              Result
            </h4>
            <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
              {project.outcome}
            </p>
          </div>

          {/* Tech */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-stone-100 dark:border-stone-800 bg-stone-50/60 dark:bg-[#161514] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 transition-colors"
              >
                <span>Open live app</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-stone-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
          >
            Close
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
