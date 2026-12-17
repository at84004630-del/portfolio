"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { FileText, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: "work", name: "Work", href: "#work" },
  { id: "about", name: "About", href: "#about" },
  { id: "awards", name: "Awards", href: "#awards" },
  { id: "contact", name: "Contact", href: "#contact" },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(link.id);
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-5xl mx-auto rounded-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 dark:bg-[#1A1918]/85 backdrop-blur-xl border border-stone-200/90 dark:border-stone-800/90 shadow-lg shadow-stone-900/5 dark:shadow-black/30 px-4 py-2"
            : "bg-white/60 dark:bg-[#1A1918]/50 backdrop-blur-md border border-stone-200/60 dark:border-stone-800/60 px-4 py-2"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            href="#"
            className="flex items-center gap-2.5 rounded-full focus:outline-hidden focus:ring-2 focus:ring-[#EA580C]/50 pr-2"
          >
            <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#EA580C] via-[#F97316] to-[#6366F1] flex items-center justify-center text-white text-xs font-bold shadow-xs shrink-0">
              A
            </span>
            <span className="font-semibold text-sm text-zinc-900 dark:text-stone-100 whitespace-nowrap">
              {PORTFOLIO_DATA.personal.name}
            </span>
          </Link>

          {/* Center Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-zinc-900 dark:text-white"
                      : "text-stone-600 dark:text-stone-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="studio-nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-stone-100 dark:bg-stone-800 -z-10"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FB923C]" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="px-4 py-1.5 text-xs font-semibold rounded-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-stone-100 dark:text-zinc-900 dark:hover:bg-white transition-colors whitespace-nowrap"
            >
              Say hello
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-1.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="p-1.5 rounded-full text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-2 max-w-5xl mx-auto rounded-2xl bg-white/95 dark:bg-[#1A1918]/95 backdrop-blur-xl border border-stone-200 dark:border-stone-800 shadow-xl p-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-stone-800 text-zinc-900 dark:text-stone-100"
            >
              Resume PDF
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-center bg-zinc-900 text-white dark:bg-stone-100 dark:text-zinc-900"
            >
              Say hello
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
