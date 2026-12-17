"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { handleSpotlightMove } from "@/lib/ui-tokens";
import {
  GraduationCap,
  Award,
  MapPin,
  CheckCircle2,
  Copy,
  Check,
  Trophy,
} from "lucide-react";

type TimelineFilter = "all" | "honors" | "education";

export function TimelineSection() {
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const [copiedCert, setCopiedCert] = useState<string | null>(null);

  const handleCopyCert = (certId: string) => {
    navigator.clipboard.writeText(certId);
    setCopiedCert(certId);
    setTimeout(() => setCopiedCert(null), 2000);
  };

  return (
    <section
      id="timeline"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600 dark:text-cyan-400 font-semibold block mb-2">
              {"// 04. RECOGNITION & ACADEMICS"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Hackathon Honors, Credentials &amp; Education
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Verified national hackathon placements, technical certifications, and ongoing MCA/BCA computer science education.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
            {(
              [
                { id: "all", label: "Split Overview" },
                { id: "honors", label: "Honors & Certs" },
                { id: "education", label: "Education" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab.id
                    ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dual-Column or Single Focus Layout */}
        <div
          className={`grid grid-cols-1 gap-8 ${
            filter === "all" ? "lg:grid-cols-12" : "max-w-4xl"
          }`}
        >
          {/* Honors & Certifications Column */}
          {(filter === "all" || filter === "honors") && (
            <div className={filter === "all" ? "lg:col-span-7 space-y-4" : "space-y-4"}>
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Honors, Hackathons &amp; Certifications
                </h3>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_DATA.honorsAndCertifications.map((item, idx) => (
                  <div
                    key={idx}
                    onPointerMove={handleSpotlightMove}
                    className="spotlight-card p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 shadow-xs hover:border-indigo-500/35 transition-all"
                  >
                    <div className="relative z-10 space-y-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                        {item.badge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 shrink-0">
                            <Award className="w-3 h-3" />
                            <span>{item.badge}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {item.issuer}
                        </span>
                        <span>·</span>
                        <span>{item.event}</span>
                        <span>·</span>
                        <span className="font-mono text-indigo-600 dark:text-cyan-400">
                          {item.dateOrBatch}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>

                      {item.certId && (
                        <button
                          type="button"
                          onClick={() => handleCopyCert(item.certId!)}
                          className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 hover:border-indigo-500/40 cursor-pointer"
                          title="Copy Certificate ID"
                        >
                          <span className="text-slate-400">Cert ID:</span>
                          <strong className="text-indigo-600 dark:text-cyan-300">
                            {item.certId}
                          </strong>
                          {copiedCert === item.certId ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3 text-slate-400" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Academic Timeline Column */}
          {(filter === "all" || filter === "education") && (
            <div className={filter === "all" ? "lg:col-span-5 space-y-4" : "space-y-4"}>
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Academic Foundation
                </h3>
              </div>

              <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900/60 ml-3 pl-6 space-y-6">
                {PORTFOLIO_DATA.education.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#060913] bg-indigo-600 dark:bg-cyan-400" />
                    <div
                      onPointerMove={handleSpotlightMove}
                      className="spotlight-card p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 shadow-xs space-y-3"
                    >
                      <div className="relative z-10 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-semibold text-indigo-600 dark:text-cyan-400">
                            {item.period}
                          </span>
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-cyan-300 border border-indigo-200/70 dark:border-indigo-800/60">
                            {item.statusOrGpa}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                          {item.degree}
                        </h4>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {item.institution}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {item.location}
                          </span>
                        </div>

                        {item.details && item.details.length > 0 && (
                          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                            {item.details.map((d, dIdx) => (
                              <li key={dIdx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.coursework && item.coursework.length > 0 && (
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1.5">
                              Core Coursework
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {item.coursework.map((course) => (
                                <span
                                  key={course}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                                >
                                  {course}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
