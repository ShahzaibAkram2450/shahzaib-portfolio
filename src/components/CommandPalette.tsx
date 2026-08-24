/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Search, Terminal, Mail, Sparkles, X, Star, Bot, ExternalLink } from "lucide-react";
import { PROJECTS, BIO } from "../data";
import { SessionType } from "./InteractiveTerminal";

interface CommandPaletteProps {
  onRunSimulation: (id: SessionType) => void;
}

export default function CommandPalette({ onRunSimulation }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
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
    window.dispatchEvent(new Event("storage"));
    setIsOpen(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(BIO.contact.email);
    setIsOpen(false);
  };

  const commands = [
    {
      id: "run-ai-agent",
      title: "Simulate AI Outbound Voice Agent",
      subtitle: "Execute OpenAI Realtime + Amazon Chime PSTN audio pipeline",
      icon: <Bot className="w-4 h-4 text-emerald-500" />,
      action: () => {
        onRunSimulation("ai-agent");
        const el = document.getElementById("sandbox-simulator");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      id: "run-drone",
      title: "Simulate Drone GCS Session",
      subtitle: "Execute WebRTC & telemetry pipeline log scanner",
      icon: <Terminal className="w-4 h-4 text-indigo-400" />,
      action: () => {
        onRunSimulation("drone");
        const el = document.getElementById("sandbox-simulator");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      id: "run-crypto",
      title: "Simulate Cryptographic Secure Handshake",
      subtitle: "Demonstrate asymmetric key exchange & E2EE messaging",
      icon: <Terminal className="w-4 h-4 text-purple-400" />,
      action: () => {
        onRunSimulation("cryptography");
        const el = document.getElementById("sandbox-simulator");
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
        const el = document.getElementById("sandbox-simulator");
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
      id: "open-linkedin",
      title: "Visit LinkedIn Profile",
      subtitle: "linkedin.com/in/shahzaibmakram",
      icon: <ExternalLink className="w-4 h-4 text-blue-500" />,
      action: () => {
        window.open(BIO.contact.linkedin, "_blank", "noopener,noreferrer");
      }
    },
    {
      id: "copy-email-address",
      title: "Copy Shahzaib's Email",
      subtitle: BIO.contact.email,
      icon: <Mail className="w-4 h-4 text-zinc-500" />,
      action: handleCopyEmail
    }
  ];

  // Dynamic projects shortcuts matching criteria
  const projectCommands = PROJECTS.map((proj) => ({
    id: `project-${proj.id}`,
    title: `Project: ${proj.title}`,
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
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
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
        className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono border rounded-lg transition-all duration-150
                   bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-700
                   dark:bg-zinc-900/60 dark:hover:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 select-none shadow-sm shrink-0 cursor-pointer"
        title="Open Command Palette (Ctrl+K or ⌘K)"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Command Palette</span>
        <kbd className="hidden sm:inline px-1 py-0.5 text-[9px] bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded text-zinc-500">
          ⌘K
        </kbd>
      </button>

      {/* Modal Dialog */}
      {isOpen && (
        <div
          id="cmd-palette-backdrop"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-20 sm:pt-28 px-4"
        >
          <div
            id="cmd-palette-dialog"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                ref={inputRef}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleArrowNav}
                placeholder="Type a command or jump to project..."
                className="w-full bg-transparent text-xs font-mono text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 focus:outline-none"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="max-h-72 overflow-y-auto p-2 font-mono text-xs space-y-1">
              {filteredItems.length === 0 ? (
                <div className="p-4 text-center text-zinc-400 text-[11px]">
                  No matching commands or projects found.
                </div>
              ) : (
                filteredItems.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-colors ${
                      idx === selectedIndex
                        ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-850"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="shrink-0">{item.icon}</div>
                      <div className="truncate">
                        <div className="font-medium truncate text-xs">{item.title}</div>
                        <div className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    {idx === selectedIndex && (
                      <span className="text-[9px] text-zinc-400 hidden sm:inline font-sans">
                        Press ↵
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-950/60 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-zinc-400 font-mono flex items-center justify-between">
              <span>Navigate with ↑ ↓ • Select ↵</span>
              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
