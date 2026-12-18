"use client";

import React from "react";
import { Project } from "@/data/portfolio-data";
import { TONE_STYLES } from "@/lib/ui-tokens";
import {
  CheckCircle2,
  Mic,
  ShieldCheck,
  Plane,
  Sun,
  Moon,
  FileCheck2,
  WifiOff,
  Lock,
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
            <div className="flex items-center justify-between text-[10px] text-stone-400 mb-1">
              <span>Client Email</span>
              <span className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 font-medium">
                Quote-Linked
              </span>
            </div>
            <p className="text-xs text-stone-700 dark:text-stone-200 leading-snug">
              &ldquo;Need a{" "}
              <span className="bg-amber-200/70 dark:bg-amber-500/25 px-1 rounded font-medium">
                5-page launch site
              </span>{" "}
              by Friday. Maybe add booking later?&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-emerald-200/80 dark:border-emerald-800/60 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                5-Page Site · Booking marked &ldquo;To confirm&rdquo;
              </span>
            </div>
            <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 shrink-0">
              60s Sign-Off ✓
            </span>
          </div>
        </div>
      );

    case "pramaan":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Mic className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-stone-700 dark:text-stone-200 italic truncate">
                &ldquo;UP32 KT 4412, M20 nahi M25, 6 cum...&rdquo;
              </p>
            </div>
            {/* Decorative voice bars */}
            <div className="flex items-center gap-0.5 h-4 shrink-0" aria-hidden="true">
              {[40, 85, 55, 100, 65, 35].map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}%` }}
                  className="w-0.5 rounded-full bg-[#D97706]/70"
                />
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-dashed border-amber-300 dark:border-amber-700/60 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileCheck2 className="w-4 h-4 text-[#D97706] shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                Challan #408 · UP32 KT 4412 · M25 · 6 cum
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 shrink-0">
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
                &ldquo;Took my morning pill, knee feels sore&rdquo;
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                8AM ✓
              </span>
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500">
                8PM
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1E1C1A] border border-emerald-200/80 dark:border-emerald-800/60 p-3 shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 truncate">
                Drug safety check clear · Family updated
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
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
                UPI Dispute · ₹4,200
              </span>
              <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                4.2m turnaround
              </span>
            </div>
            <div className="flex items-center justify-between gap-1 text-[10px] font-medium text-stone-500 dark:text-stone-400">
              <span className="text-zinc-900 dark:text-stone-200">1. Debited</span>
              <span className="h-[1px] flex-1 bg-blue-300 dark:bg-blue-800" />
              <span className="text-zinc-900 dark:text-stone-200">2. Logs</span>
              <span className="h-[1px] flex-1 bg-blue-300 dark:bg-blue-800" />
              <span className="text-zinc-900 dark:text-stone-200">3. RBI Rule</span>
              <span className="h-[1px] flex-1 bg-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">Cleared ✓</span>
            </div>
          </div>
        </div>
      );

    case "medtrace":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 overflow-hidden shadow-xs">
            <div className="px-3 py-1.5 bg-stone-50 dark:bg-stone-900 border-b border-stone-200/60 dark:border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[10px] font-mono text-stone-400">patch_diff.py</span>
            </div>
            <div className="p-3 font-mono text-[11px] space-y-1">
              <div className="text-rose-600 dark:text-rose-400">- patient_id: [MASKED_PHI]</div>
              <div className="text-emerald-700 dark:text-emerald-300">+ safe_null_guard() · 16/16 pass</div>
            </div>
          </div>
        </div>
      );

    case "medisense":
      return (
        <div className="space-y-2.5 w-full">
          <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <WifiOff className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-900 dark:text-stone-100">
                  Offline Clinic Workstation
                </div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400">
                  Voice, scan heatmaps &amp; drug checks
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 shrink-0">
              <Lock className="w-2.5 h-2.5" />
              <span>0 KB Cloud</span>
            </span>
          </div>
        </div>
      );

    case "microshield":
      return (
        <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3.5 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-zinc-900 dark:text-stone-100">DEL</span>
              <span className="text-stone-400 text-xs">····</span>
              <Plane className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-stone-400 text-xs">····</span>
              <span className="text-xs font-bold text-zinc-900 dark:text-stone-100">BOM</span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300">
              Delayed 3h 20m
            </span>
          </div>
          <div className="pt-2 border-t border-dashed border-stone-200 dark:border-stone-700 flex items-center justify-between text-xs">
            <span className="font-medium text-stone-600 dark:text-stone-300">
              Automatic USDC claim payout
            </span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              Sent ✓
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-xl bg-white/95 dark:bg-[#1E1C1A] border border-stone-200/80 dark:border-stone-700/70 p-3.5 shadow-xs space-y-2.5">
          <div className="flex items-center gap-2 text-xs">
            <span className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300 font-semibold">
              <Sun className="w-3.5 h-3.5" />
              <span>Day 8AM–8PM</span>
            </span>
            <span className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold">
              <Moon className="w-3.5 h-3.5" />
              <span>Night 8PM–8AM</span>
            </span>
          </div>
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-stone-600 dark:text-stone-300">
              Private check-in &amp; monthly payslip
            </span>
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              Ready &lt; 0.5s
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
      className={`relative w-full h-full ${tone.canvas} ${
        size === "hero"
          ? "rounded-2xl p-5 sm:p-6 min-h-[220px]"
          : size === "modal"
          ? "rounded-2xl p-5 sm:p-6"
          : "p-5 min-h-[195px]"
      } flex flex-col justify-between gap-4 border border-stone-200/70 dark:border-stone-800/80 overflow-hidden`}
    >
      {/* Subtle corner accent orb */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-700 dark:text-stone-200">
          <span className={`w-2 h-2 rounded-full ${tone.dot}`} />
          <span>{project.shortTag}</span>
        </span>

        {project.liveDemoUrl && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-black/35 text-emerald-700 dark:text-emerald-300 border border-stone-200/70 dark:border-stone-700/70 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Live App</span>
          </span>
        )}
      </div>

      <div className="my-auto relative z-10">{renderMiniMockup(project.id)}</div>
    </div>
  );
}
