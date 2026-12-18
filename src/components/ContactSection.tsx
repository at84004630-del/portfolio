"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import {
  Mail,
  Send,
  Check,
  Copy,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./Icons";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [needsActivation, setNeedsActivation] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = (field: "email" | "phone", value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      if (result.needsActivation) setNeedsActivation(true);
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not send message right now. Please email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Friendly Contact Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                Get in touch
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-stone-50">
                Let&apos;s build something{" "}
                <span className="font-serif-display italic font-normal text-[#EA580C] dark:text-[#FB923C]">
                  together.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
                Looking for a software engineering role, internship, or want to chat about a project? Send a quick note.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="text-sm font-medium text-zinc-900 dark:text-stone-100 truncate hover:underline"
                  >
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", PORTFOLIO_DATA.personal.email)}
                  aria-label="Copy email"
                  className="p-1.5 rounded-full text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer shrink-0"
                >
                  {copiedField === "email" ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800 flex items-center justify-between gap-2">
                <a
                  href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/\s+/g, "")}`}
                  className="text-sm font-medium text-zinc-900 dark:text-stone-100 hover:underline pl-1"
                >
                  {PORTFOLIO_DATA.personal.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", PORTFOLIO_DATA.personal.phone)}
                  aria-label="Copy phone number"
                  className="p-1.5 rounded-full text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer shrink-0"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800 hover:border-stone-300 transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-stone-100">
                    <LinkedinIcon className="w-4 h-4 text-blue-600" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                </a>

                <a
                  href={PORTFOLIO_DATA.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800 hover:border-stone-300 transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-stone-100">
                    <GithubIcon className="w-4 h-4" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Minimal Message Form */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -inset-2 rounded-[2rem] studio-halo blur-2xl opacity-55 pointer-events-none -z-10" />
            <div className="p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#1A1918]/95 border border-stone-200/90 dark:border-stone-800/90 studio-card backdrop-blur-md">
              {errorMessage && (
                <div className="p-4 mb-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="underline font-semibold shrink-0"
                  >
                    Email directly
                  </a>
                </div>
              )}

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/50 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                    {needsActivation ? "Check inbox to activate form" : "Message sent!"}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 max-w-sm mx-auto">
                    {needsActivation
                      ? `Click the one-time activation link sent to ${PORTFOLIO_DATA.personal.email}.`
                      : `Thanks ${formData.name} — your note is in my inbox.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setNeedsActivation(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="text-xs font-semibold text-[#EA580C] underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="_honey"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-stone-600 dark:text-stone-300 mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 text-zinc-900 dark:text-white placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#EA580C]/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-stone-600 dark:text-stone-300 mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 text-zinc-900 dark:text-white placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#EA580C]/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-stone-600 dark:text-stone-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="What are we building?"
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 text-zinc-900 dark:text-white placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#EA580C]/40"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-stone-600 dark:text-stone-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write a short message..."
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 text-zinc-900 dark:text-white placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#EA580C]/40 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full font-semibold text-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 dark:hover:bg-white disabled:opacity-70 transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
