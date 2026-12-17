"use client";

import React from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA, ProjectCategory } from "@/data/portfolio-data";
import { handleSpotlightMove } from "@/lib/ui-tokens";
import {
  Bot,
  Mic,
  Server,
  ShieldCheck,
  Languages,
  CheckCircle2,
  FileText,
  Download,
  ArrowUpRight,
} from "lucide-react";

interface AboutSectionProps {
  onSelectCategory: (cat: ProjectCategory | "All") => void;
  onOpenResume: () => void;
}

const PILLAR_ICONS = [
  <Bot key="agents" className="w-5 h-5 text-indigo-500 dark:text-cyan-400" />,
  <Mic key="voice" className="w-5 h-5 text-amber-500" />,
  <Server key="backend" className="w-5 h-5 text-cyan-500" />,
  <ShieldCheck key="security" className="w-5 h-5 text-emerald-500" />,
];

export function AboutSection({
  onSelectCategory,
  onOpenResume,
}: AboutSectionProps) {
  const handlePillarClick = (category: ProjectCategory) => {
    onSelectCategory(category);
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600 dark:text-cyan-400 font-semibold block mb-2">
            {"// 01. ENGINEERING PROFILE"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Grounded in CS Fundamentals, Proven in Production Prototypes
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Narrative + Document Vault */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div
              onPointerMove={handleSpotlightMove}
              className="spotlight-card flex-1 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 shadow-xs space-y-4"
            >
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  Engineering Philosophy
                </h3>

                {PORTFOLIO_DATA.about.bio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    MCA Scholar @ Amity Online
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    BCA Graduate (7.50 / 10.0)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Catalyst AI Top 5.5% &amp; SBI GFF Shortlist
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Dual Mini-Cards: Languages + Document Vault */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Spoken Languages */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-cyan-400">
                    <Languages className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Communication
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Multilingual voice &amp; team docs
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_DATA.about.spokenLanguages.map((lang) => (
                    <span
                      key={lang.language}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                    >
                      <span className="font-semibold">{lang.language}</span>
                      <span className="text-[10px] text-slate-400">
                        ({lang.level})
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Recruiter Document Vault */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Recruiter Kit
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        ATS Resume &amp; Cover Letter PDF
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Preview Docs</span>
                  </button>
                  <a
                    href={PORTFOLIO_DATA.personal.resumePdf}
                    download="Abhinav_Tripathi_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Interactive Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {PORTFOLIO_DATA.about.pillars.map((pillar, idx) => (
              <button
                key={pillar.title}
                type="button"
                onClick={() => handlePillarClick(pillar.targetCategory)}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card group text-left p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 hover:border-indigo-500/45 shadow-xs transition-all duration-200 cursor-pointer"
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shrink-0">
                      {PILLAR_ICONS[idx]}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors mb-1">
                        {pillar.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pillar.desc}
                      </p>
                      <span className="inline-flex items-center gap-1 mt-2 text-[11px] font-mono text-indigo-600 dark:text-cyan-400">
                        <span>View {pillar.targetCategory}</span>
                        <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
