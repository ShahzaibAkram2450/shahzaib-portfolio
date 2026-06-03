/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CASE_STUDY } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Shield, Cpu, Activity, Lightbulb } from "lucide-react";

export default function ProjectDeepDive() {
  const [activeTab, setActiveTab] = useState(0);

  const getIcon = (id: string) => {
    switch (id) {
      case "problem":
        return <Shield className="w-4 h-4 text-rose-500" />;
      case "architecture":
        return <Cpu className="w-4 h-4 text-indigo-500" />;
      case "telemetry":
        return <Activity className="w-4 h-4 text-emerald-400" />;
      case "cv-stack":
        return <Terminal className="w-4 h-4 text-amber-500" />;
      case "reflection":
        return <Lightbulb className="w-4 h-4 text-amber-400" />;
      default:
        return <Terminal className="w-4 h-4" />;
    }
  };

  return (
    <section id="deep-dive-section" className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/10 p-5 md:p-7 overflow-hidden">
      {/* Title */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-2.5 rounded text-[10px] font-mono font-medium tracking-wider uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          Featured Engineering Deep Dive
        </div>
        <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          {CASE_STUDY.title}
        </h3>
        <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
          {CASE_STUDY.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-zinc-200/50 dark:border-zinc-800/50">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 font-mono text-[11px] border-b lg:border-b-0 lg:border-r border-zinc-200/50 dark:border-zinc-800/50 pr-0 lg:pr-4">
          {CASE_STUDY.slides.map((slide, index) => {
            const isActive = index === activeTab;
            return (
              <button
                id={`deepdive-tab-${slide.id}`}
                key={slide.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-all duration-200 whitespace-nowrap lg:w-full select-none
                  ${isActive
                    ? "bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 font-medium translate-x-0 lg:translate-x-1"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/70 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/50"
                  }`}
              >
                {getIcon(slide.id)}
                <span className="opacity-70">{slide.tag}</span>
              </button>
            );
          })}
        </div>

        {/* Content Panel */}
        <div className="lg:col-span-8 min-h-[220px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="space-y-4"
            >
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 dark:text-zinc-500">
                  {CASE_STUDY.slides[activeTab].tag}
                </span>
                <h4 className="font-display font-semibold text-base text-zinc-900 dark:text-zinc-100 mt-0.5">
                  {CASE_STUDY.slides[activeTab].heading}
                </h4>
              </div>

              <div className="space-y-3">
                {CASE_STUDY.slides[activeTab].paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-xs text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed text-justify"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider indicator footer */}
          <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 dark:text-zinc-600 mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
            <span>Section {activeTab + 1} of {CASE_STUDY.slides.length}</span>
            <div className="flex gap-1.5 h-1 items-center">
              {CASE_STUDY.slides.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${idx === activeTab ? "w-4 bg-zinc-800 dark:bg-zinc-200" : "w-1 bg-zinc-200 dark:bg-zinc-800"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
