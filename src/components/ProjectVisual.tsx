"use client";

import React from "react";
import { Project } from "@/data/portfolio-data";
import { ACCENT_TOKENS, PIPELINE_KIND_META } from "@/lib/ui-tokens";
import { ArrowRight, Sparkles } from "lucide-react";

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = true }: ProjectVisualProps) {
  const accent = ACCENT_TOKENS[project.accentColor];
  const heroMetric = project.metrics[0];

  return (
    <div
      className={`relative w-full ${
        compact ? "min-h-[224px] p-4" : "p-6"
      } overflow-hidden bg-slate-950 text-white flex flex-col justify-between gap-3 select-none`}
    >
      {/* Subtle architectural blueprint mesh */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundSize: "22px 22px",
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)",
        }}
      />
      <div
        className={`absolute -top-16 -right-16 w-52 h-52 rounded-full bg-gradient-to-br ${accent.glowFrom} ${accent.glowTo} blur-2xl pointer-events-none`}
      />

      {/* Top Metadata Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-slate-200 border border-white/15 backdrop-blur-xs whitespace-nowrap shrink-0">
          {project.category}
        </span>

        <div className="flex items-center gap-1.5 min-w-0">
          {project.liveStatusLabel && (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 whitespace-nowrap shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{project.liveStatusLabel}</span>
            </span>
          )}
          {!compact && project.badge && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/25 text-indigo-100 border border-indigo-400/35 whitespace-nowrap">
              <Sparkles className="w-2.5 h-2.5 text-cyan-300 shrink-0" />
              <span>{project.badge}</span>
            </span>
          )}
        </div>
      </div>

      {/* Center Architecture Pipeline Diagram: 2x2 grid in card, 4-across in modal */}
      <div className="relative z-10 my-auto">
        {compact ? (
          <div className="grid grid-cols-2 gap-2">
            {project.pipeline.map((node) => {
              const kindMeta = PIPELINE_KIND_META[node.kind];
              return (
                <div
                  key={node.stage}
                  className="min-w-0 rounded-lg bg-slate-900/90 border border-white/10 px-2.5 py-2 shadow-inner"
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-[9px] font-mono text-slate-400">
                      {node.stage}
                    </span>
                    <span
                      className={`text-[8px] font-mono px-1.5 py-0.2 rounded border whitespace-nowrap ${kindMeta.pillClass}`}
                    >
                      {kindMeta.label}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-100 truncate">
                    {node.title}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            {project.pipeline.map((node, idx) => {
              const kindMeta = PIPELINE_KIND_META[node.kind];
              return (
                <React.Fragment key={node.stage}>
                  <div className="flex-1 min-w-0 rounded-lg bg-slate-900/90 border border-white/10 px-3 py-2.5 shadow-inner">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-mono text-slate-400">
                        {node.stage}
                      </span>
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded border whitespace-nowrap ${kindMeta.pillClass}`}
                      >
                        {kindMeta.label}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-100 truncate">
                      {node.title}
                    </div>
                  </div>
                  {idx < project.pipeline.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0 hidden sm:block" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-300 pt-2 border-t border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2 h-2 rounded-full ${accent.dot} shrink-0`} />
          <span className="font-semibold text-white truncate">{project.shortName}</span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-400 whitespace-nowrap">{project.year}</span>
        </div>

        {heroMetric && (
          <div className="text-right whitespace-nowrap shrink-0">
            <span className="text-slate-400 mr-1">{heroMetric.label}:</span>
            <strong className="text-cyan-300">{heroMetric.value}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
