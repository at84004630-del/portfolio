"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { Award, GraduationCap, Copy, Check } from "lucide-react";

export function TimelineSection() {
  const [copiedCert, setCopiedCert] = useState(false);

  const handleCopyCert = (certId: string) => {
    navigator.clipboard.writeText(certId);
    setCopiedCert(true);
    setTimeout(() => setCopiedCert(false), 2000);
  };

  return (
    <section
      id="awards"
      className="py-16 sm:py-24 border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
            Recognition &amp; Schooling
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-stone-50">
            Awards &amp;{" "}
            <span className="font-serif-display italic font-normal text-[#EA580C] dark:text-[#FB923C]">
              Education
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Awards */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800/90 studio-card divide-y divide-stone-100 dark:divide-stone-800/80 overflow-hidden">
            {PORTFOLIO_DATA.honors.map((honor, idx) => (
              <div key={idx} className="p-5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C] shrink-0" />
                    <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-stone-100">
                      {honor.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-stone-400">
                    {honor.year}
                  </span>
                </div>
                <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 pl-6">
                  {honor.org}
                </p>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 pl-6 leading-relaxed">
                  {honor.detail}
                </p>
                {honor.certId && (
                  <div className="pl-6 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopyCert(honor.certId!)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-[11px] font-mono text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 cursor-pointer"
                    >
                      <span>ID: {honor.certId}</span>
                      {copiedCert ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Education */}
          <div className="lg:col-span-5 space-y-4">
            {PORTFOLIO_DATA.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800/90 studio-card space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] dark:text-[#FB923C]">
                    <GraduationCap className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-stone-100">
                  {edu.degree}
                </h3>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {edu.school}
                </p>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed pt-1">
                  {edu.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
