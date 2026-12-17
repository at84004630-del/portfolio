import type React from "react";
import type { AccentColor, PipelineStage } from "@/data/portfolio-data";

export function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export const ACCENT_TOKENS: Record<
  AccentColor,
  {
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    glowFrom: string;
    glowTo: string;
    nodeBorder: string;
    dot: string;
    statText: string;
    activeRing: string;
  }
> = {
  indigo: {
    badgeBg: "bg-indigo-500/10 dark:bg-indigo-500/15",
    badgeText: "text-indigo-700 dark:text-indigo-300",
    badgeBorder: "border-indigo-500/25",
    glowFrom: "from-indigo-500/15",
    glowTo: "to-cyan-500/10",
    nodeBorder: "border-indigo-500/30 dark:border-indigo-400/30",
    dot: "bg-indigo-500",
    statText: "text-indigo-600 dark:text-indigo-400",
    activeRing: "hover:border-indigo-500/45",
  },
  emerald: {
    badgeBg: "bg-emerald-500/10 dark:bg-emerald-500/15",
    badgeText: "text-emerald-700 dark:text-emerald-300",
    badgeBorder: "border-emerald-500/25",
    glowFrom: "from-emerald-500/15",
    glowTo: "to-teal-500/10",
    nodeBorder: "border-emerald-500/30 dark:border-emerald-400/30",
    dot: "bg-emerald-500",
    statText: "text-emerald-600 dark:text-emerald-400",
    activeRing: "hover:border-emerald-500/45",
  },
  cyan: {
    badgeBg: "bg-cyan-500/10 dark:bg-cyan-500/15",
    badgeText: "text-cyan-700 dark:text-cyan-300",
    badgeBorder: "border-cyan-500/25",
    glowFrom: "from-cyan-500/15",
    glowTo: "to-blue-500/10",
    nodeBorder: "border-cyan-500/30 dark:border-cyan-400/30",
    dot: "bg-cyan-500",
    statText: "text-cyan-600 dark:text-cyan-400",
    activeRing: "hover:border-cyan-500/45",
  },
  amber: {
    badgeBg: "bg-amber-500/10 dark:bg-amber-500/15",
    badgeText: "text-amber-700 dark:text-amber-300",
    badgeBorder: "border-amber-500/25",
    glowFrom: "from-amber-500/15",
    glowTo: "to-orange-500/10",
    nodeBorder: "border-amber-500/30 dark:border-amber-400/30",
    dot: "bg-amber-500",
    statText: "text-amber-600 dark:text-amber-400",
    activeRing: "hover:border-amber-500/45",
  },
  violet: {
    badgeBg: "bg-violet-500/10 dark:bg-violet-500/15",
    badgeText: "text-violet-700 dark:text-violet-300",
    badgeBorder: "border-violet-500/25",
    glowFrom: "from-violet-500/15",
    glowTo: "to-fuchsia-500/10",
    nodeBorder: "border-violet-500/30 dark:border-violet-400/30",
    dot: "bg-violet-500",
    statText: "text-violet-600 dark:text-violet-400",
    activeRing: "hover:border-violet-500/45",
  },
  rose: {
    badgeBg: "bg-rose-500/10 dark:bg-rose-500/15",
    badgeText: "text-rose-700 dark:text-rose-300",
    badgeBorder: "border-rose-500/25",
    glowFrom: "from-rose-500/15",
    glowTo: "to-pink-500/10",
    nodeBorder: "border-rose-500/30 dark:border-rose-400/30",
    dot: "bg-rose-500",
    statText: "text-rose-600 dark:text-rose-400",
    activeRing: "hover:border-rose-500/45",
  },
};

export const PIPELINE_KIND_META: Record<
  PipelineStage["kind"],
  { label: string; pillClass: string }
> = {
  ingest: {
    label: "INGEST",
    pillClass: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  },
  process: {
    label: "ENGINE",
    pillClass: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
  },
  guard: {
    label: "GUARDRAIL",
    pillClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
  },
  output: {
    label: "OUTPUT",
    pillClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  },
};
