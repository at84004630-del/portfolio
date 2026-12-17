"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio-data";
import {
  Search,
  X,
  ArrowRight,
  FileText,
  Mail,
  Phone,
  Layers,
  ExternalLink,
  Compass,
} from "lucide-react";

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Quick Actions";
  title: string;
  subtitle: string;
  icon: "section" | "project" | "resume" | "copy" | "external";
  onExecute: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProject: (project: Project) => void;
  onOpenResume: () => void;
}

function CommandPaletteDialog({
  onClose,
  onOpenProject,
  onOpenResume,
}: Omit<CommandPaletteProps, "isOpen">) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const allItems = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = [
      { id: "sec-about", group: "Sections", title: "Engineering Profile", subtitle: "Philosophy, languages & recruiter kit", icon: "section", onExecute: () => { document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
      { id: "sec-projects", group: "Sections", title: "Flagship Projects", subtitle: "11 shipped systems & architecture specs", icon: "section", onExecute: () => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
      { id: "sec-skills", group: "Sections", title: "Technical Matrix", subtitle: "Python, TypeScript, LangGraph, Rust, Docker", icon: "section", onExecute: () => { document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
      { id: "sec-timeline", group: "Sections", title: "Honors & Education", subtitle: "Catalyst AI, SBI GFF, IBM Bob 2.0, MCA", icon: "section", onExecute: () => { document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
      { id: "sec-contact", group: "Sections", title: "Contact & Hiring", subtitle: "Direct message, phone, email & links", icon: "section", onExecute: () => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    ];

    const actions: CommandItem[] = [
      {
        id: "act-resume",
        group: "Quick Actions",
        title: "Open Resume & Cover Letter Studio",
        subtitle: "Preview PDF inline or download",
        icon: "resume",
        onExecute: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "act-email",
        group: "Quick Actions",
        title: "Copy Email Address",
        subtitle: PORTFOLIO_DATA.personal.email,
        icon: "copy",
        onExecute: () => {
          navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
          setToastMsg("Copied email to clipboard!");
          setTimeout(onClose, 700);
        },
      },
      {
        id: "act-phone",
        group: "Quick Actions",
        title: "Copy Phone Number",
        subtitle: PORTFOLIO_DATA.personal.phone,
        icon: "copy",
        onExecute: () => {
          navigator.clipboard.writeText(PORTFOLIO_DATA.personal.phone);
          setToastMsg("Copied phone number!");
          setTimeout(onClose, 700);
        },
      },
      {
        id: "act-github",
        group: "Quick Actions",
        title: "Open GitHub Profile",
        subtitle: PORTFOLIO_DATA.personal.github,
        icon: "external",
        onExecute: () => {
          window.open(PORTFOLIO_DATA.personal.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const projects: CommandItem[] = PORTFOLIO_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      title: p.title,
      subtitle: `${p.category} · ${p.badge || p.year}`,
      icon: "project",
      onExecute: () => {
        onClose();
        onOpenProject(p);
      },
    }));

    return [...actions, ...projects, ...sections];
  }, [onClose, onOpenProject, onOpenResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const safeActiveIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[safeActiveIdx]) {
        e.preventDefault();
        filtered[safeActiveIdx].onExecute();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [filtered, safeActiveIdx, onClose]);

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "project":
        return <Layers className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />;
      case "resume":
        return <FileText className="w-4 h-4 text-emerald-500" />;
      case "copy":
        return toastMsg ? <Mail className="w-4 h-4 text-emerald-500" /> : <Phone className="w-4 h-4 text-amber-500" />;
      case "external":
        return <ExternalLink className="w-4 h-4 text-blue-500" />;
      default:
        return <Compass className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={{ duration: 0.16 }}
        className="relative z-10 w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search projects, actions, or sections (e.g. BriefReady, Resume, Pramaan)..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {toastMsg && (
          <div className="px-4 py-2 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border-b border-emerald-500/20">
            {toastMsg}
          </div>
        )}

        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No matching commands or projects found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isHighlighted = idx === safeActiveIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={item.onExecute}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    isHighlighted
                      ? "bg-indigo-50 dark:bg-indigo-950/50 text-slate-900 dark:text-white"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/60"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shrink-0">
                      {renderIcon(item.icon)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {item.group}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span>{filtered.length} results</span>
        </div>
      </motion.div>
    </div>
  );
}

export function CommandPalette(props: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {props.isOpen && (
        <CommandPaletteDialog
          onClose={props.onClose}
          onOpenProject={props.onOpenProject}
          onOpenResume={props.onOpenResume}
        />
      )}
    </AnimatePresence>
  );
}
