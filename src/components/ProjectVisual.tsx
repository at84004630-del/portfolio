"use client";

import React from "react";
import { Project } from "@/data/portfolio-data";
import { TONE_STYLES } from "@/lib/ui-tokens";
import {
  CheckCircle2,
  Mic,
  ShieldCheck,
  Plane,
  Clock,
  FileCheck2,
  WifiOff,
  Wrench,
} from "lucide-react";

interface ProjectVisualProps {
  project: Project;
  size?: "card" | "hero" | "modal";
}

function renderMiniMockup(id: string) {
  switch (id) {
    case "briefready":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs">
            <div className="text-[10px] font-medium text-stone-400 mb-1">
              Client Email Snippet
            </div>
            <p className="text-xs text-stone-700 dark:text-stone-200 leading-snug">
              &ldquo;Need a <span className="bg-amber-200/60 dark:bg-amber-500/25 px-1 rounded">5-page launch site</span> by Friday. Maybe add booking later?&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-emerald-200/80 dark:border-emerald-800/60 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                Confirmed: 5-Page Site · Booking marked &ldquo;TBC&rdquo;
              </span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 shrink-0">
              60s Link
            </span>
          </div>
        </div>
      );

    case "pramaan":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Mic className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs text-stone-700 dark:text-stone-200 italic truncate">
              &ldquo;UP32 KT 4412, M20 nahi M25, 6 cum, Verma ji...&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileCheck2 className="w-4 h-4 text-[#D97706] shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                Challan #408 · UP32 KT 4412 · 6 cum M25
              </span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 shrink-0">
              Verified
            </span>
          </div>
        </div>
      );

    case "wellness":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Mic className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs text-stone-700 dark:text-stone-200 truncate">
                &ldquo;Took my morning pill, knee aches a bit&rdquo;
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-emerald-200/80 dark:border-emerald-800/60 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                No drug conflict · Family updated
              </span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 shrink-0">
              Top 5.5%
            </span>
          </div>
        </div>
      );

    case "saathi":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
              UPI Dispute · ₹4,200 Failed Debit
            </span>
            <span className="text-[10px] font-medium text-stone-500">RRN Checked</span>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-sky-200/80 dark:border-sky-800/60 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                Refund cleared within RBI policy rules
              </span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 shrink-0">
              4.2m
            </span>
          </div>
        </div>
      );

    case "medtrace":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs font-mono text-[11px] space-y-1">
            <div className="text-rose-600 dark:text-rose-400">- patient_id: [REDACTED_PHI]</div>
            <div className="text-emerald-700 dark:text-emerald-300">+ safe_null_guard() · 16/16 tests pass</div>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-indigo-200/80 dark:border-indigo-800/60 p-2.5 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
                Patch verified with 0 KB data leak
              </span>
            </div>
            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-300">
              &lt; 90s
            </span>
          </div>
        </div>
      );

    case "medisense":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
                Air-Gapped Clinic Mode
              </span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              0 KB Cloud
            </span>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs text-xs text-stone-600 dark:text-stone-300">
            Local speech intake, scan heatmaps &amp; drug checks running on Snapdragon NPU.
          </div>
        </div>
      );

    case "microshield":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plane className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
                Flight DEL → BOM · Delayed 3h 20m
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-emerald-200/80 dark:border-emerald-800/60 p-3 shadow-xs flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
              Instant USDC payout triggered
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              No Paperwork
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
                Day Shift 8AM–8PM · Night 8PM–8AM
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
              Private check-in &amp; monthly payslip ready
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300">
              &lt; 0.5s
            </span>
          </div>
        </div>
      );
  }
}

export function ProjectVisual({ project, size = "card" }: ProjectVisualProps) {
  const tone = TONE_STYLES[project.tone];

  return (
    <div
      className={`relative w-full ${tone.canvas} ${
        size === "hero"
          ? "rounded-2xl p-5 sm:p-6 min-h-[220px]"
          : size === "modal"
          ? "rounded-2xl p-5 sm:p-6"
          : "p-5 min-h-[205px]"
      } flex flex-col justify-between gap-4 border border-stone-200/60 dark:border-stone-800/80`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-600 dark:text-stone-300">
          <span className={`w-2 h-2 rounded-full ${tone.dot}`} />
          <span>{project.shortTag}</span>
        </span>

        {project.liveDemoUrl && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 dark:bg-black/30 text-emerald-700 dark:text-emerald-300 border border-stone-200/70 dark:border-stone-700/70">
            Live App
          </span>
        )}
      </div>

      <div className="my-auto">{renderMiniMockup(project.id)}</div>
    </div>
  );
}
