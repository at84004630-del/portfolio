"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PORTFOLIO_DATA,
  Project,
  ProjectCategory,
} from "@/data/portfolio-data";
import { updateSpotlight } from "@/lib/ui-tokens";
import { ProjectVisual } from "./ProjectVisual";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectsSectionProps {
  onOpenProject: (project: Project) => void;
}

const CATEGORIES: Array<ProjectCategory | "All"> = [
  "All",
  "AI Apps",
  "Voice & Web",
  "Health & Edge",
  "Finance & Work",
];

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [showMore, setShowMore] = useState(false);

  const filtered =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  const showSpotlight = selectedCategory === "All" && filtered.length > 0;

  return (
    <section
      id="work"
      className="py-16 sm:py-24 border-t border-stone-200/80 dark:border-stone-800/80 bg-white/45 dark:bg-[#141413]/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Clean Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-stone-50">
              Products I&apos;ve built and{" "}
              <span className="font-serif-display italic font-normal text-[#EA580C] dark:text-[#FB923C]">
                shipped
              </span>
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300">
              Click any card to read the story behind it, or jump straight into the live app.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-zinc-900 text-white dark:bg-stone-100 dark:text-zinc-900 shadow-xs"
                      : "bg-white dark:bg-[#181716] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-stone-300"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid: High-Contrast Dark Obsidian Lead Card + 2-Col Editorial Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isSpotlight = showSpotlight && idx === 0;

              if (isSpotlight) {
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="md:col-span-2 p-[1.5px] rounded-[28px] gradient-bezel shadow-2xl shadow-zinc-900/15"
                  >
                    <article
                      onPointerMove={updateSpotlight}
                      className="spotlight-surface group rounded-[26.5px] bg-[#151413] text-stone-100 overflow-hidden p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
                    >
                      <div
                        onClick={() => onOpenProject(project)}
                        className="relative z-10 lg:col-span-7 cursor-pointer rounded-2xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.01]"
                      >
                        <ProjectVisual project={project} size="card" />
                      </div>

                      <div className="relative z-10 lg:col-span-5 flex flex-col justify-between py-2 pr-1">
                        <div className="space-y-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FB923C]">
                              Featured Build
                            </span>
                            {project.recognition && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/25">
                                <Sparkles className="w-3 h-3 shrink-0" />
                                <span>{project.recognition}</span>
                              </span>
                            )}
                          </div>

                          <h3
                            onClick={() => onOpenProject(project)}
                            className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#FB923C] transition-colors cursor-pointer"
                          >
                            {project.name}
                          </h3>

                          <p className="text-sm text-stone-300 leading-relaxed">
                            {project.oneLiner}
                          </p>

                          <div className="grid grid-cols-3 gap-2 pt-1">
                            {project.metrics.map((m) => (
                              <div
                                key={m.label}
                                className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10"
                              >
                                <div className="text-xs font-bold text-white">
                                  {m.value}
                                </div>
                                <div className="text-[10px] text-stone-400">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.tech.slice(0, 4).map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.08] text-stone-200 border border-white/10"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {project.liveDemoUrl && (
                              <a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold bg-white text-zinc-900 hover:bg-stone-100 transition-colors"
                              >
                                <span>Live app</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-stone-300 hover:bg-white/10 transition-colors"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              <span>Code</span>
                            </a>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="text-xs font-semibold text-[#FB923C] hover:underline underline-offset-4 cursor-pointer px-2 py-1"
                          >
                            Read story →
                          </button>
                        </div>
                      </div>
                    </article>
                  </motion.div>
                );
              }

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  onPointerMove={updateSpotlight}
                  className="spotlight-surface group rounded-3xl bg-white dark:bg-[#181716] border border-stone-200/90 dark:border-stone-800/90 studio-card hover:border-stone-300 dark:hover:border-stone-700 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between p-3"
                >
                  <div className="relative z-10">
                    <div
                      onClick={() => onOpenProject(project)}
                      className="cursor-pointer rounded-2xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.01]"
                    >
                      <ProjectVisual project={project} size="card" />
                    </div>

                    <div className="px-3 pt-5 pb-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          onClick={() => onOpenProject(project)}
                          className="text-xl font-bold text-zinc-900 dark:text-stone-50 group-hover:text-[#EA580C] dark:group-hover:text-[#FB923C] transition-colors cursor-pointer"
                        >
                          {project.name}
                        </h3>

                        {project.recognition && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>{project.recognition}</span>
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                        {project.oneLiner}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 px-3 pb-2 pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
                        >
                          <span>Live app</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="text-xs font-semibold text-[#EA580C] dark:text-[#FB923C] hover:underline underline-offset-4 cursor-pointer px-2 py-1"
                    >
                      Read story →
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Quiet Collapsible Index */}
        <div className="mt-12 pt-8 border-t border-stone-200/80 dark:border-stone-800/80">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="w-full flex items-center justify-between text-left group cursor-pointer py-2"
          >
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-stone-100 group-hover:text-[#EA580C] dark:group-hover:text-[#FB923C] transition-colors">
                More experiments, data analytics &amp; hackathon builds ({PORTFOLIO_DATA.moreProjects.length})
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                FrontierAtlas, Palmora AI, AORA AI, A/B testing &amp; SQL analytics repositories
              </p>
            </div>
            <span className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
              {showMore ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {showMore && (
            <div className="mt-4 divide-y divide-stone-200/80 dark:divide-stone-800/80 rounded-2xl bg-white dark:bg-[#181716] border border-stone-200/90 dark:border-stone-800 overflow-hidden">
              {PORTFOLIO_DATA.moreProjects.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-zinc-900 dark:text-stone-100">
                        {item.title}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                        {item.kind}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-300">
                      {item.oneLiner}
                    </p>
                  </div>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] dark:text-[#FB923C] hover:underline shrink-0"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
