"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const THEME_SYNC_EVENT = "portfolio-theme-change";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    const id = requestAnimationFrame(() => {
      syncFromDom();
      setMounted(true);
    });

    window.addEventListener(THEME_SYNC_EVENT, syncFromDom);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener(THEME_SYNC_EVENT, syncFromDom);
    };
  }, []);

  const toggle = () => {
    const next = !isDark;
    if (next) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.colorScheme = "dark";
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.colorScheme = "light";
      localStorage.setItem("portfolio-theme", "light");
    }
    window.dispatchEvent(new Event(THEME_SYNC_EVENT));
  };

  if (!mounted) {
    return <div className="w-8 h-8 rounded-full" />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="p-2 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
