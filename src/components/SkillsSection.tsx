"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { handleSpotlightMove } from "@/lib/ui-tokens";
import {
  Code2,
  Brain,
  Globe,
  Database,
  Cloud,
  Binary,
  Sparkles,
  Search,
  X,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Programming Languages": <Code2 className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />,
  "Generative AI & Agentic Systems": <Brain className="w-4 h-4 text-violet-500" />,
  "Web, APIs & Voice Systems": <Globe className="w-4 h-4 text-amber-500" />,
  "Databases & Data Engineering": <Database className="w-4 h-4 text-emerald-500" />,
  "Cloud, DevOps & Testing": <Cloud className="w-4 h-4 text-cyan-500" />,
  "Core CS & Web3 Foundations": <Binary className="w-4 h-4 text-blue-500" />,
};

const LEVEL_STYLES: Record<string, string> = {
  Advanced:
    "bg-indigo-500/10 text-indigo-700 dark:text-cyan-300 border-indigo-500/25",
  Proficient:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  Intermediate:
    "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
  Practicing:
    "bg-slate-200/70 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700",
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = [
    "All",
    ...PORTFOLIO_DATA.skills.categories.map((c) => c.name),
  ];

  const displayedCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORTFOLIO_DATA.skills.categories
      .filter((c) => activeCategory === "All" || c.name === activeCategory)
      .map((cat) => ({
        ...cat,
        skills: q
          ? cat.skills.filter(
              (s) =>
                s.name.toLowerCase().includes(q) ||
                s.details.toLowerCase().includes(q)
            )
          : cat.skills,
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [activeCategory, query]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-50/60 dark:bg-[#050811]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600 dark:text-cyan-400 font-semibold block mb-2">
              {"// 03. TECHNICAL MATRIX"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Stack, Runtimes &amp; Engineering Depth
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Technologies actively shipped across multi-agent backends, voice PWAs, ETL graphs, and edge hardware.
            </p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find skill (Docker, FastAPI, SQL)..."
              aria-label="Search skills"
              className="w-full sm:w-64 pl-9 pr-8 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear skill search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-xs"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((category, idx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              onPointerMove={handleSpotlightMove}
              className="spotlight-card p-6 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 shadow-xs flex flex-col justify-between hover:border-indigo-500/35 transition-all"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
                    {CATEGORY_ICONS[category.name] || (
                      <Code2 className="w-4 h-4 text-indigo-500" />
                    )}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {category.name}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800/80 hover:border-indigo-500/30 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </span>
                        <span
                          className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md border ${
                            LEVEL_STYLES[skill.level] || LEVEL_STYLES.Proficient
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {skill.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {category.name.includes("Core CS") && (
                <div className="relative z-10 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 text-[11px] text-indigo-600 dark:text-cyan-400 font-medium">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Daily DSA problem solving in Java &amp; Python</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
