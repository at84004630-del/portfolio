"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { updateSpotlight } from "@/lib/ui-tokens";
import {
  FileText,
  Download,
  Globe,
  Quote,
  Code2,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";

interface AboutSectionProps {
  onOpenResume: () => void;
}

const GROUP_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code2 className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" />,
  "Web & Mobile": <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
  "AI & Voice": <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
  "Data & Tools": <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
};

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Human Bio + Contrasting Dark Manifesto Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                About Me
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-stone-50">
                Simple design,{" "}
                <span className="font-serif-display italic font-normal text-[#EA580C] dark:text-[#FB923C]">
                  dependable
                </span>{" "}
                engineering.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {PORTFOLIO_DATA.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Contrasting Charcoal Editorial Pull-Quote + Metrics */}
            <div className="p-6 rounded-3xl bg-[#151413] text-stone-100 border border-stone-800 shadow-xl space-y-5">
              <div className="space-y-2">
                <Quote className="w-4 h-4 text-[#FB923C]" />
                <p className="font-serif-display italic text-xl sm:text-2xl text-white leading-snug">
                  &ldquo;Good software respects the person using it—whether they&apos;re a client signing a brief or a clerk at a noisy yard.&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div>
                  <div className="text-lg font-bold text-white">7</div>
                  <div className="text-[11px] text-stone-400">Live web apps</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-[#FB923C]">Top 5.5%</div>
                  <div className="text-[11px] text-stone-400">Catalyst AI rank</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-emerald-400">3 Honors</div>
                  <div className="text-[11px] text-stone-400">National awards</div>
                </div>
              </div>
            </div>

            {/* Spoken Languages */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-stone-600 dark:text-stone-300">
              <Globe className="w-4 h-4 text-stone-400" />
              {PORTFOLIO_DATA.about.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 rounded-full bg-white dark:bg-[#181716] border border-stone-200 dark:border-stone-800 font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* Resume Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Preview resume</span>
              </button>
              <a
                href={PORTFOLIO_DATA.personal.resumePdf}
                download="Abhinav_Tripathi_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white dark:bg-[#181716] border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200 hover:border-stone-300 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Spotlight-Enabled 4-Card Toolset */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PORTFOLIO_DATA.skills.map((group) => (
              <div
                key={group.name}
                onPointerMove={updateSpotlight}
                className="spotlight-surface p-5 rounded-3xl bg-white dark:bg-[#181716] border border-stone-200/90 dark:border-stone-800/90 studio-card hover:border-stone-300 dark:hover:border-stone-700 transition-all space-y-3"
              >
                <div className="relative z-10 flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800/90">
                    {GROUP_ICONS[group.name]}
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-stone-100">
                    {group.name}
                  </h3>
                </div>
                <div className="relative z-10 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-stone-100 dark:bg-stone-800/90 text-stone-700 dark:text-stone-300 hover:bg-[#EA580C]/10 hover:text-[#C2410C] dark:hover:text-[#FDBA74] transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
