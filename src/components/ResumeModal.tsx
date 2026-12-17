"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { X, Download, ExternalLink, FileText } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [docType, setDocType] = useState<"resume" | "coverLetter">("resume");

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const activeUrl =
    docType === "resume"
      ? PORTFOLIO_DATA.personal.resumePdf
      : PORTFOLIO_DATA.personal.coverLetterPdf;

  const activeFilename =
    docType === "resume"
      ? "Abhinav_Tripathi_Resume.pdf"
      : "Abhinav_Tripathi_Cover_Letter.pdf";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-4xl h-[88vh] rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-stone-100 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#EA580C]" />
                <div className="inline-flex p-0.5 rounded-full bg-stone-100 dark:bg-stone-800">
                  <button
                    type="button"
                    onClick={() => setDocType("resume")}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      docType === "resume"
                        ? "bg-white dark:bg-stone-950 text-zinc-900 dark:text-white shadow-xs"
                        : "text-stone-600 dark:text-stone-400"
                    }`}
                  >
                    Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocType("coverLetter")}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      docType === "coverLetter"
                        ? "bg-white dark:bg-stone-950 text-zinc-900 dark:text-white shadow-xs"
                        : "text-stone-600 dark:text-stone-400"
                    }`}
                  >
                    Cover Letter
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-stone-700 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open tab</span>
                </a>
                <a
                  href={activeUrl}
                  download={activeFilename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 text-white dark:bg-stone-100 dark:text-zinc-900"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="p-1.5 rounded-full text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-stone-100 dark:bg-stone-950">
              <iframe
                key={activeUrl}
                src={`${activeUrl}#view=FitH`}
                title={activeFilename}
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
