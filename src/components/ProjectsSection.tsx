"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PORTFOLIO_DATA,
  Project,
  ProjectCategory,
} from "@/data/portfolio-data";
import { ACCENT_TOKENS, handleSpotlightMove } from "@/lib/ui-tokens";
import { ProjectVisual } from "./ProjectVisual";
import {
  ExternalLink,
  ArrowUpRight,
  Search,
  FlaskConical,
  ChevronDown,
  ChevronUp,
  Sparkles,
  X,
} from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectsSectionProps {
  selectedCategory: ProjectCategory | "All";
  onSelectCategory: (cat: ProjectCategory | "All") => void;
  onOpenProject: (project: Project) => void;
}

const CATEGORIES: Array<ProjectCategory | "All"> = [
  "All",
  "AI & Agents",
  "Voice & Full-Stack",
  "Backend & Data",
  "Edge AI & Web3",
];

export function ProjectsSection({
  selectedCategory,
  onSelectCategory,
  onOpenProject,
}: ProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [showLabs, setShowLabs] = useState(true);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PORTFOLIO_DATA.projects.length };
    PORTFOLIO_DATA.projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_DATA.projects.filter((project) => {
      if (selectedCategory !== "All" && project.category !== selectedCategory) {
        return false;
      }
      if (featuredOnly && !project.featured) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.title,
        project.tagline,
        project.overview,
        project.badge || "",
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, featuredOnly, searchQuery]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600 dark:text-cyan-400 font-semibold block mb-2">
              {"// 02. SHIPPED PLATFORMS & SYSTEMS"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              High-Impact Engineering Deliverables
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Click any project blueprint to inspect its 4-stage pipeline, guardrails, and verified test/deployment metrics.
            </p>
          </div>

          {/* Search & Featured Switch */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Python, LangGraph, Solana..."
                aria-label="Filter projects by technology or keyword"
                className="w-full sm:w-64 pl-9 pr-8 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear project search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                featuredOnly
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flagship Only</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs with Live Counts */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-xs"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.2 rounded-md ${
                    isSelected
                      ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-900"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              No projects matched your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFeaturedOnly(false);
                onSelectCategory("All");
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const accent = ACCENT_TOKENS[project.accentColor];
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    onPointerMove={handleSpotlightMove}
                    className={`spotlight-card group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/85 dark:border-slate-800/90 shadow-xs hover:shadow-xl ${accent.activeRing} transition-all duration-300 overflow-hidden`}
                  >
                    <div className="relative z-10 flex flex-col flex-1">
                      {/* Resolution-independent interactive visual schematic header */}
                      <div
                        className="cursor-pointer relative"
                        onClick={() => onOpenProject(project)}
                      >
                        <ProjectVisual project={project} compact />
                        <div className="absolute bottom-11 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/95 text-slate-900 text-[11px] font-bold shadow-md">
                            <span>Inspect Architecture</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          {project.badge && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-cyan-300 border border-indigo-500/20">
                              <Sparkles className="w-3 h-3 shrink-0" />
                              <span>{project.badge}</span>
                            </span>
                          )}
                          <div>
                            <h3
                              onClick={() => onOpenProject(project)}
                              className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors cursor-pointer leading-snug"
                            >
                              {project.title}
                            </h3>
                            <p className="text-xs text-indigo-600 dark:text-cyan-400 font-medium mt-1">
                              {project.tagline}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {project.overview}
                          </p>
                        </div>

                        <div className="space-y-3 pt-1">
                          {/* Metrics Strip */}
                          <div className="grid grid-cols-2 gap-2">
                            {project.metrics.slice(0, 2).map((m) => (
                              <div
                                key={m.label}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800"
                              >
                                <div className={`text-xs font-bold font-mono tabular-nums ${accent.statText}`}>
                                  {m.value}
                                </div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Tech Stack Pills */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.techStack.length > 4 && (
                              <span className="px-1.5 py-0.5 rounded-md text-[11px] font-mono text-slate-400">
                                +{project.techStack.length - 4}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="relative z-10 px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>

                        {project.demoAvailable && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-xs transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 hover:underline underline-offset-4 cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Secondary Research, Analytics & Hackathon Archive Shelf */}
        <div className="mt-16 pt-12 border-t border-slate-200/70 dark:border-slate-800/70">
          <button
            type="button"
            onClick={() => setShowLabs((prev) => !prev)}
            className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-cyan-400 border border-indigo-200/60 dark:border-indigo-800/60">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                  Data Analytics &amp; Hackathon Labs Archive
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Statistical A/B experimentation, SQL/Python cohort analytics, and Amazon Fire TV / Alexa+ MCP prototypes.
                </p>
              </div>
            </div>
            <span className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {showLabs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {showLabs && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {PORTFOLIO_DATA.researchLabs.map((lab) => (
                <div
                  key={lab.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between space-y-4 hover:border-indigo-500/35 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-cyan-300 border border-slate-200/70 dark:border-slate-700/70">
                        {lab.tag}
                      </span>
                      {lab.githubUrl && (
                        <a
                          href={lab.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${lab.title} GitHub repository`}
                          className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {lab.title}
                    </h4>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {lab.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lab.summary}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/70">
                    <div className="flex flex-wrap gap-1">
                      {lab.metrics.map((m) => (
                        <span
                          key={m}
                          className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {lab.techStack.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono text-slate-500 dark:text-slate-400"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
