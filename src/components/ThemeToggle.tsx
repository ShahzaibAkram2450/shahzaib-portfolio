/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Synchronize state with theme changes from external controls like CommandPalette
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      id="theme-toggler-btn"
      onClick={toggleTheme}
      className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border rounded-md transition-all duration-200 
                 border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-700
                 dark:border-zinc-800 dark:hover:border-zinc-700 dark:bg-zinc-900/50 dark:hover:bg-zinc-950 dark:text-zinc-400"
      title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
    >
      {theme === "dark" ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          <span>[theme: dark]</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-slate-500" />
          <span>[theme: light]</span>
        </>
      )}
    </button>
  );
}
