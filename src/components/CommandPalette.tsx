/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Search, Terminal, Mail, Phone, Sun, Moon, Sparkles, X, Star } from "lucide-react";
import { PROJECTS } from "../data";

interface CommandPaletteProps {
  onRunSimulation: (id: "drone" | "cryptography" | "cloud") => void;
}

export default function CommandPalette({ onRunSimulation }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
      // Disable scrolling body
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const handleToggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    }
    // force state update in any toggle representation
    window.dispatchEvent(new Event("storage"));
    setIsOpen(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shahzaibakram819@gmail.com");
    alert("Copied email: shahzaibakram819@gmail.com");
    setIsOpen(false);
  };

  const commands = [
    {
      id: "run-drone",
      title: "Simulate Drone GCS session",
      subtitle: "Execute WebRTC & telemetry pipeline log scanner",
      icon: <Terminal className="w-4 h-4 text-emerald-500" />,
      action: () => {
        onRunSimulation("drone");
        const el = document.getElementById("terminal-simulator");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      id: "run-crypto",
      title: "Simulate Cryptographic Secure Handshake",
      subtitle: "Demonstrate asymmetric key exchange & E2EE messaging",
      icon: <Terminal className="w-4 h-4 text-indigo-400" />,
      action: () => {
        onRunSimulation("cryptography");
        const el = document.getElementById("terminal-simulator");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      id: "run-cloud",
      title: "Simulate AWS Cloud Stress & Autoscaling",
      subtitle: "Test load spikes & Multi-AZ RDS target health",
      icon: <Terminal className="w-4 h-4 text-amber-500" />,
      action: () => {
        onRunSimulation("cloud");
        const el = document.getElementById("terminal-simulator");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      id: "toggle-dark-mode",
      title: "Toggle Light / Dark theme",
      subtitle: "Switch between paper-light and obsidian dark displays",
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      action: handleToggleTheme
    },
    {
      id: "copy-email-address",
      title: "Copy Shahzaib's Business Email",
      subtitle: "shahzaibakram819@gmail.com",
      icon: <Mail className="w-4 h-4 text-zinc-500" />,
      action: handleCopyEmail
    }
  ];

  // Dynamic projects shortcuts matching criteria
  const projectCommands = PROJECTS.map((proj) => ({
    id: `project-${proj.id}`,
    title: `Navigate to: ${proj.title}`,
    subtitle: proj.tagline,
    icon: <Star className="w-4 h-4 text-amber-500 fill-amber-500/10" />,
    action: () => {
      const el = document.getElementById(`project-item-card-${proj.id}`);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }));

  const allItems = [...commands, ...projectCommands];

  const filteredItems = allItems.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  const handleArrowNav = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
        setIsOpen(false);
      }
    }
  };

  return (
    <>
      {/* Floating Header Access Button */}
      <button
        id="cmd-palette-launcher"
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 md:px-3 text-[11px] font-mono border rounded-lg transition-all duration-150
                   bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-700
                   dark:bg-zinc-900/60 dark:hover:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 select-none shadow-sm shrink-0"
      >
        <Search className="w-3.5 h-3.5 opacity-60 text-zinc-500" />
        <span className="hidden md:inline">Command Palette</span>
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 font-serif leading-none shadow-sm">
          Ctrl K
        </kbd>
      </button>

      {/* Actual Overlay Modal */}
      {isOpen && (
        <div
          ref={overlayRef}
          onClick={(e) => e.target === overlayRef.current && setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] md:pt-[15vh] px-4 bg-zinc-950/40 dark:bg-zinc-950/70 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-lg border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 overflow-hidden shadow-2xl flex flex-col max-h-[70vh] animate-fade-in">
            {/* Search Top Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-100 dark:border-zinc-850">
              <Search className="w-4 h-4 text-zinc-400 select-none shrink-0" />
              <input
                ref={inputRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleArrowNav}
                placeholder="Search commands, shortcuts, or projects..."
                className="w-full bg-transparent focus:outline-none text-[12px] font-mono text-zinc-900 dark:text-zinc-100 placeholder-zinc-400"
              />
              <button
                id="cmd-palette-close"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Suggestions / Results */}
            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
              {filteredItems.length === 0 ? (
                <div className="py-8 text-center text-zinc-500 text-xs font-mono">
                  No matching services or shortcuts found.
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      id={`cmd-item-${item.id}`}
                      key={item.id}
                      onClick={() => {
                        item.action();
                        setIsOpen(false);
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-start gap-3.5 px-3.5 py-3 rounded-lg cursor-pointer transition-all duration-150 select-none
                        ${isSelected
                          ? "bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950"
                          : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                        }`}
                    >
                      <div className="shrink-0 mt-0.5">{item.icon}</div>
                      <div className="overflow-hidden">
                        <div className="text-[11px] font-mono font-medium truncate">{item.title}</div>
                        <div className={`text-[9px] truncate transition-colors duration-150 ${isSelected ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-500"}`}>
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Command Palette Keyboard Controls Guide Footer */}
            <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-850/80 text-[9px] font-mono text-zinc-400 select-none flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span>↑↓ navigate</span>
                <span>•</span>
                <span>⏎ select</span>
              </span>
              <span>esc to cancel</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
