/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Terminal as TerminalIcon, 
  Download, 
  Printer, 
  MapPin, 
  ArrowRight, 
  Send, 
  ChevronRight, 
  Code, 
  Heart, 
  ExternalLink,
  Laptop,
  CheckCircle,
  Hash,
  Sparkles,
  ArrowUp
} from "lucide-react";

import { BIO, PROJECTS, EXPERIENCE, SKILL_GROUPS, EDUCATION, CERTIFICATIONS } from "./data";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "./components/ThemeToggle";
import ProjectDeepDive from "./components/ProjectDeepDive";
import InteractiveTerminal from "./components/InteractiveTerminal";
import ContactCard from "./components/ContactCard";
import CommandPalette from "./components/CommandPalette";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const [terminalSession, setTerminalSession] = useState<"drone" | "cryptography" | "cloud">("drone");
  const [activeMenuSection, setActiveMenuSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowBackToTop(window.scrollY > 400);
      
      // Determine active section for simple indicator
      const sections = ["home", "inside", "shipped", "longer", "tools"];
      for (const section of sections) {
        const el = document.getElementById(`${section}-section`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveMenuSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRunSimulation = (id: "drone" | "cryptography" | "cloud") => {
    setTerminalSession(id);
    const terminalOpt = document.getElementById(`term-opt-${id}`);
    terminalOpt?.click();
    const terminalStart = document.getElementById("term-start-btn");
    setTimeout(() => {
      terminalStart?.click();
    }, 300);
  };

  const handleDownloadJSON = () => {
    const resumePayload = {
      engineer: {
        fullname: BIO.name,
        title: BIO.title,
        location: BIO.contact.location,
        contact_methods: {
          email: BIO.contact.email,
          phone: BIO.contact.phone,
          linkedin: BIO.contact.linkedin,
          github: BIO.contact.github
        },
        focus: BIO.bullets
      },
      skills_inventory: SKILL_GROUPS,
      professional_experience: EXPERIENCE,
      key_projects: PROJECTS,
      academic_records: EDUCATION,
      certifications: CERTIFICATIONS,
      metadata: {
        generated_at: new Date().toISOString(),
        site_source: "React 19 + Tailwind v4 Portfolio Engine"
      }
    };

    const dataStr = JSON.stringify(resumePayload, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "shahzaib_akram_resume.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintResume = () => {
    window.print();
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.trim()) return;
    
    const emailRecipient = "shahzaibakram819@gmail.com";
    const subject = "Memo from Portfolio Visitor";
    const mailtoUrl = `mailto:${emailRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(contactMessage)}`;
    
    // Trigger standard mail client transmission
    window.location.href = mailtoUrl;
    
    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      setContactMessage("");
    }, 4000);
  };

  return (
    <div className="min-h-screen font-sans antialiased text-zinc-800 bg-stone-50/40 dark:text-zinc-350 dark:bg-zinc-950 selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-300">
      <CustomCursor />
      
      {/* GLOBAL HUD / HEADER NAVIGATION */}
      <header 
        id="main-floating-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b print:hidden
          ${scrolled 
            ? "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md shadow-sm border-zinc-200/60 dark:border-zinc-900 py-3" 
            : "bg-transparent border-transparent py-5"
          }`}
      >
        <div className="max-w-5xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo Brand Signature */}
          <a 
            id="brand-signature-link"
            href="#home-section" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("home-section")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-mono text-xs font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2 cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>shahzaib_m_akram_</span>
          </a>

          {/* Nav Links mapping sections */}
          <nav className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-zinc-500">
            {[
              { id: "home", label: "[home]" },
              { id: "inside", label: "[inside_build]" },
              { id: "shipped", label: "[shipped]" },
              { id: "longer", label: "[longer_story]" },
              { id: "tools", label: "[tools_and_stack]" }
            ].map((section) => (
              <a
                id={`nav-link-${section.id}`}
                key={section.id}
                href={`#${section.id}-section`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(`${section.id}-section`)?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`px-2.5 py-1.5 rounded-md hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-150 cursor-pointer
                  ${activeMenuSection === section.id 
                    ? "text-zinc-950 font-bold dark:text-zinc-50 bg-zinc-100/80 dark:bg-zinc-900/50" 
                    : ""
                  }`}
              >
                {section.label}
              </a>
            ))}
          </nav>

          {/* Quick HUD Interactions */}
          <div className="flex items-center gap-2">
            <CommandPalette onRunSimulation={handleRunSimulation} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* SPACE HEIGHT EXPANDER FOR FLOATING BAR IN PRINT */}
      <div className="h-16 md:h-20 print:hidden" />

      {/* MAIN CONTAINER */}
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-16">
        
        {/* HOMEPAGE HERO / INTRODUCTION SECTION */}
        <section id="home-section" className="relative pt-4 scroll-mt-24 print:hidden">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.12
                }
              }
            }}
          >
            
            {/* Tile 1: About & Bio - Span 2 cols, 2 rows */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="col-span-1 md:col-span-2 md:row-span-2 bg-zinc-50 border border-zinc-200/80 dark:bg-zinc-900/40 dark:border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6 shadow-sm transition-all duration-300 hover:border-zinc-350 dark:hover:border-zinc-700 hover:-translate-y-1 hover:scale-[1.005] hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available for Work
                  </span>
                  <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
                    Software Engineer <br/>
                    <span className="text-zinc-400 dark:text-zinc-500 font-medium font-sans">& Architect.</span>
                  </h1>
                </div>
                
                <p className="font-sans text-xs md:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 text-justify">
                  {BIO.subtitle}
                </p>

                {/* Bullets with minimalist look */}
                <div className="space-y-1.5 border-t border-zinc-200/45 dark:border-zinc-800/80 pt-3.5 text-[10.5px] font-mono text-zinc-500 dark:text-zinc-450">
                  {BIO.bullets.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold shrink-0">→</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons embedded beautifully inside */}
              <div className="flex flex-wrap items-center gap-2.5 pt-3">
                <a
                  id="sandbox-shortcut-btn"
                  href="#sandbox-simulator"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("sandbox-simulator")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs rounded-full
                             bg-zinc-950 hover:bg-zinc-800 text-zinc-50 hover:text-zinc-100 transition-all duration-200
                             dark:bg-zinc-100 dark:hover:bg-zinc-250 dark:text-zinc-950 font-bold shadow-sm"
                >
                  <TerminalIcon className="w-3.5 h-3.5" />
                  <span>Sandbox Simulator</span>
                </a>

                <a
                  id="download-resume-pdf-btn"
                  href="/Shahzaib_Muhammad_Akram_Resume.pdf"
                  download="Shahzaib_Muhammad_Akram_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border rounded-full font-mono text-xs transition-all duration-150
                             bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-750 hover:text-zinc-950
                             dark:bg-zinc-900/50 dark:hover:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-zinc-100 active:scale-95 cursor-pointer shadow-sm"
                  title="Download professional PDF resume"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Download CV</span>
                </a>
              </div>
            </motion.div>

            {/* Tile 2: Location Block - Span 1 col, 1 row */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="col-span-1 bg-zinc-950 select-none dark:bg-zinc-900/90 rounded-3xl p-6 text-white flex flex-col justify-between min-h-[190px] overflow-hidden relative shadow-md border border-transparent transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-lg hover:border-zinc-800 dark:hover:border-zinc-750"
            >
              <div className="z-10 relative">
                <p className="text-[10px] font-mono uppercase opacity-55 tracking-wider mb-1">Based In</p>
                <p className="text-[17px] font-display font-medium text-white tracking-tight">{BIO.contact.location}</p>
              </div>
              
              {/* Subtle geographic mapping circular pattern */}
              <div className="absolute bottom-0 right-0 opacity-20 transform translate-x-4 translate-y-4 text-emerald-400">
                <svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                </svg>
              </div>

              <div className="z-10 relative mt-4">
                <p className="text-xs font-mono font-medium opacity-85">GMT+5 · Rawalpindi</p>
                <p className="text-[9.5px] font-mono opacity-50">Pakistan (FAST-NUCES '26)</p>
              </div>
            </motion.div>

            {/* Tile 3: Social & Digital Coordinates */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="col-span-1 bg-zinc-50 border border-zinc-200/80 dark:bg-zinc-900/40 dark:border-zinc-800 rounded-3xl p-6 flex flex-col justify-between min-h-[190px] shadow-sm hover:border-zinc-350 dark:hover:border-zinc-750 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-zinc-400 dark:text-zinc-500 tracking-wider">Social Coordinates</span>
                <p className="text-xs text-zinc-500 dark:text-zinc-450 font-sans leading-relaxed">
                  Connect instantly or copy my digital credentials.
                </p>
              </div>
              <ContactCard />
            </motion.div>

            {/* Tile 4: Featured Drone Project Showcase - Span 2 cols, 1 row */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="col-span-1 md:col-span-2 bg-gradient-to-br from-zinc-50 to-zinc-100/70 border border-zinc-200/85 dark:from-zinc-900/30 dark:to-zinc-900/10 dark:border-zinc-800 rounded-3xl p-6 md:p-8 flex items-center justify-between gap-6 hover:border-zinc-350 dark:hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.005] hover:shadow-md"
            >
              <div className="space-y-3 flex-1">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    Latest Showcase
                  </span>
                  <h3 className="font-display font-bold text-base md:text-lg text-zinc-950 dark:text-zinc-50 leading-tight mt-1">
                    Cloud Drone GCS DaaS
                  </h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-normal text-justify">
                  A high-performance Ground Control Station enabling real-time telemetry extraction & sub-second WebRTC video processing.
                </p>
                <div className="pt-1.5 flex gap-1.5">
                  <button
                    id="bento-run-drone-simulation"
                    onClick={() => {
                      handleRunSimulation("drone");
                      document.getElementById("sandbox-simulator")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 font-mono text-[9px] font-bold rounded-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-sm"
                  >
                    <span>Run Telemetry simulation</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>

              {/* Graphical mini radar frame */}
              <div className="hidden sm:flex w-24 h-24 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex-shrink-0 items-center justify-center relative overflow-hidden shadow-sm">
                <div className="w-16 h-16 rounded-full border border-zinc-150 dark:border-zinc-850 absolute animate-ping opacity-25" />
                <div className="w-10 h-10 rounded-full border border-indigo-400/40 dark:border-indigo-500/40 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  </div>
                </div>
                <div className="absolute top-2 right-2 text-[8px] font-mono text-zinc-400 dark:text-zinc-650 tracking-tighter">
                  33.68° N
                </div>
              </div>
            </motion.div>

          </motion.div>
        </section>

        {/* PRINT SPECIAL PAGE-BREAK / RESUME SUMMARY (Only visible in CSS Print flow) */}
        <section className="hidden print:block pt-4 space-y-4 text-xs">
          <div className="border-b-2 border-zinc-800 pb-3 flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{BIO.name}</h2>
              <p className="text-sm font-mono text-zinc-650">{BIO.title}</p>
            </div>
            <div className="text-right text-xs font-mono text-zinc-600">
              <p>{BIO.contact.email}</p>
              <p>{BIO.contact.phone}</p>
              <p>{BIO.contact.location}</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-mono font-bold uppercase underline">Profile & Career Objective</h3>
            <p className="mt-1 text-justify leading-relaxed">{BIO.longerVersion}</p>
          </div>
        </section>

        {/* SHAHZAIB'S ENGINEERING CASE STUDY DEEP DIVE SECTION */}
        <section id="inside-section" className="scroll-mt-24 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-400">#01_</span>
            <h2 className="font-display font-bold text-lg md:text-xl text-zinc-900 dark:text-zinc-100">
              Inside the Drone Build
            </h2>
          </div>
          <ProjectDeepDive />
        </section>

        {/* INTERACTIVE LOGS TERMINAL SECTION */}
        <section id="sandbox-simulator" className="space-y-4 scroll-mt-24">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-zinc-400">#02_</span>
              <h2 className="font-display font-bold text-lg md:text-xl text-zinc-900 dark:text-zinc-100">
                Connection Sandbox
              </h2>
            </div>
            <span className="hidden sm:inline font-mono text-[10px] text-zinc-400">
              Toggle sessions down from dropdown inside
            </span>
          </div>
          <InteractiveTerminal />
        </section>

        {/* THINGS SHIPPED (RESUME PROJECTS, INTERNSHIPS, FREELANCE) */}
        <section id="shipped-section" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-400">#03_</span>
            <h2 className="font-display font-bold text-lg md:text-xl text-zinc-900 dark:text-zinc-100">
              Things I've Shipped
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-zinc-200/55 dark:border-zinc-800/80">
            
            {/* Column A: Featured Architectured Designs */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-zinc-200/50 pb-2 dark:border-zinc-900">
                <span className="font-mono text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  Featured Systems
                </span>
                <span className="h-px bg-zinc-200/70 flex-1 dark:bg-zinc-800" />
              </div>
              
              <div className="space-y-4 text-justify">
                {PROJECTS.filter(p => ["fyp-drone", "scalable-web", "secure-e2ee"].includes(p.id)).map((p) => (
                  <div
                    id={`project-item-card-${p.id}`}
                    key={p.id}
                    className="p-4 border border-zinc-200/60 dark:border-zinc-850 rounded-xl bg-white/40 dark:bg-zinc-900/10 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1 hover:scale-[1.015] transition-all duration-300 space-y-2.5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display font-bold text-xs md:text-[13px] text-zinc-950 dark:text-zinc-100">
                        {p.title}
                      </h4>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-400 text-zinc-500 shrink-0">
                        {p.period}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
                      {p.tagline}
                    </p>
                    {/* Tech details */}
                    <div className="flex flex-wrap gap-1 pt-1.5 border-t border-zinc-100 dark:border-zinc-800/40">
                      {p.tech.map((t, tIdx) => (
                        <span key={tIdx} className="font-mono text-[9.5px] font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-200/60 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column B: Professional Deployments (Experience) */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-zinc-200/50 pb-2 dark:border-zinc-900">
                <span className="font-mono text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  Active Internships
                </span>
                <span className="h-px bg-zinc-200/70 flex-1 dark:bg-zinc-800" />
              </div>

              <div className="space-y-4">
                {EXPERIENCE.map((exp) => (
                  <div
                    id={`experience-card-${exp.id}`}
                    key={exp.id}
                    className="p-4 border border-zinc-200/60 dark:border-zinc-850 rounded-xl bg-white/40 dark:bg-zinc-900/10 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1 hover:scale-[1.015] transition-all duration-300 space-y-2.5 shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <h4 className="font-display font-bold text-xs md:text-[13px] text-zinc-950 dark:text-zinc-100">
                          {exp.role}
                        </h4>
                        <span className="font-mono text-[9px] text-zinc-400 shrink-0">
                          {exp.type}
                        </span>
                      </div>
                      <p className="font-mono text-[9px] text-zinc-500">
                        {exp.company} • {exp.period}
                      </p>
                    </div>
                    {/* Compact bullets */}
                    <ul className="text-[10px] text-zinc-600 dark:text-zinc-400 space-y-1 text-justify font-sans leading-relaxed">
                      {exp.bullets.slice(0, 2).map((bullet, idx) => (
                        <li key={idx} className="list-disc ml-3.5 pl-0.5">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Column C: Personal Utilities and Formative Systems */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-zinc-200/50 pb-2 dark:border-zinc-900">
                <span className="font-mono text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  Utilities & Tools
                </span>
                <span className="h-px bg-zinc-200/70 flex-1 dark:bg-zinc-800" />
              </div>

              <div className="space-y-4">
                {PROJECTS.filter(p => ["freefuel", "contapp"].includes(p.id)).map((p) => (
                  <div
                    id={`project-item-card-${p.id}`}
                    key={p.id}
                    className="p-4 border border-zinc-200/60 dark:border-zinc-800/85 rounded-xl bg-white/40 dark:bg-zinc-900/10 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-750 hover:-translate-y-1 hover:scale-[1.015] transition-all duration-300 space-y-2.5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display font-bold text-xs md:text-[13px] text-zinc-950 dark:text-zinc-100">
                        {p.title}
                      </h4>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-400 text-zinc-500 shrink-0">
                        {p.period}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed text-justify">
                      {p.tagline}
                    </p>
                    {/* Compact tech lists */}
                    <div className="flex flex-wrap gap-1 pt-1.5 border-t border-zinc-100 dark:border-zinc-800/40">
                      {p.tech.map((t, tIdx) => (
                        <span key={tIdx} className="font-mono text-[9.5px] font-medium text-zinc-700 dark:text-zinc-300">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Micro educational timeline widget */}
                <div className="p-4 border border-zinc-100 dark:border-zinc-900 rounded-xl bg-zinc-50/50 dark:bg-zinc-950/20 text-[10px] space-y-2">
                  <span className="font-mono text-[9px] font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block uppercase">
                    Certification Highlights
                  </span>
                  {CERTIFICATIONS.map(cert => (
                    <div key={cert.id} className="space-y-0.5">
                      <div className="font-mono font-medium text-zinc-800 dark:text-zinc-200 leading-tight">
                        {cert.name}
                      </div>
                      <div className="text-zinc-500 capitalize text-[9px]">
                        {cert.issuer} • {cert.period}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* PRINT FLAGGED PROJECTS LISTINGS IN DETAIL */}
        <section className="hidden print:block space-y-4 text-xs">
          <h3 className="text-sm font-mono font-bold uppercase underline pb-1">Primary Projects</h3>
          {PROJECTS.map((p) => (
            <div key={p.id} className="mb-3">
              <div className="flex justify-between font-bold text-[11px]">
                <span>{p.title} | {p.tech.join(", ")}</span>
                <span>{p.period}</span>
              </div>
              <ul className="mt-1 list-disc ml-4 space-y-0.5">
                {p.bullets.map((b, idx) => (
                  <li key={idx} className="text-justify leading-relaxed">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* THE LONGER VERSION / RECRUITER NARRATIVE */}
        <section id="longer-section" className="scroll-mt-24 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-400">#04_</span>
            <h2 className="font-display font-bold text-lg md:text-xl text-zinc-900 dark:text-zinc-100">
              The Longer Version
            </h2>
          </div>

          <div className="pt-2 border-t border-zinc-200/55 dark:border-zinc-800/80 font-sans text-xs md:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400 text-justify flow-root">
            {/* Education timeline - floated on md screens and larger to let narrative text wrap around it */}
            <div className="w-full md:float-right md:w-[300px] md:ml-6 md:mb-4 p-4 mb-6 md:mb-0 border border-zinc-250/50 dark:border-zinc-850 rounded-xl bg-white/40 dark:bg-zinc-900/10 space-y-4 shrink-0">
              <span className="font-mono text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                Academic Background
              </span>
              <div className="space-y-4 text-left">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="font-display font-bold text-[11px] text-zinc-900 dark:text-zinc-100 leading-snug">
                      {edu.school}
                    </p>
                    <div className="font-mono text-[9.5px] text-zinc-500 leading-tight">
                      <p>{edu.degree}</p>
                      <p className="text-zinc-405">{edu.period} • {edu.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mb-4">
              I am a final-year Software Engineering student at FAST-NUCES, graduating in June 2026, with a strong focus on full-stack development, cloud infrastructure, DevOps, and AI-powered systems. I enjoy building scalable applications that combine modern web technologies with real-world engineering challenges, ranging from cloud-native platforms to autonomous drone systems.
            </p>
            <p className="mb-4">
              My interests lie in software architecture, distributed systems, backend engineering, and automation. I enjoy understanding how systems work beneath the surface—whether it's designing secure APIs, optimizing database performance, implementing CI/CD pipelines, or architecting reliable cloud deployments. I am particularly drawn to solving problems that require both software engineering fundamentals and practical system design.
            </p>
            <p className="mb-4">
              Through internships at <strong>Aartec</strong> and <strong>Nexium</strong>, I gained hands-on experience developing production-ready web and mobile applications using React, React Native, Next.js, Node.js, Supabase, Firebase, AWS, Docker, and modern deployment workflows. These experiences strengthened my ability to work across the entire stack, from user-facing interfaces to backend services, cloud infrastructure, and automation pipelines.
            </p>
            <p className="mb-4">
              One of my most significant projects is a BVLOS Drone-as-a-Service platform that enables autonomous drone operations and AI-powered solar defect detection. The platform integrates real-time telemetry, WebRTC streaming, MQTT communication, cloud infrastructure, and computer vision systems. Building this project deepened my understanding of scalable architectures, real-time systems, AI integration, and the challenges of connecting physical devices with intuitive software experiences.
            </p>
            <p className="mb-0">
              I am passionate about building products that are reliable, scalable, and impactful, while continuously learning new technologies and engineering practices that help turn complex ideas into practical solutions.
            </p>
          </div>
        </section>

        {/* WHAT I ACTUALLY USE (TOOLS & TECH STACK SECTION) */}
        <section id="tools-section" className="scroll-mt-24 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-400">#05_</span>
            <h2 className="font-display font-bold text-lg md:text-xl text-zinc-900 dark:text-zinc-100">
              What I Actually Use
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-zinc-200/55 dark:border-zinc-800/80">
            {/* Column 1: Monospace stack lists */}
            <div className="space-y-4">
              <p className="font-sans text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed text-justify">
                Here's a breakdown of the specific tech stacks, programming syntaxes, DevOps channels, and communication layers that I run in my day-to-day dev pipeline.
              </p>

              <div className="grid grid-cols-1 gap-3.5 pt-1">
                {SKILL_GROUPS.map((grp, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="font-mono text-[9.5px] font-bold text-zinc-400 dark:text-zinc-505 uppercase tracking-wide">
                      {grp.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {grp.items.map((item, itemIdx) => (
                        <span 
                          key={itemIdx} 
                          className="font-mono text-[10px] text-zinc-700 bg-zinc-100 border border-zinc-200/50 px-2 py-0.5 rounded-md
                                     dark:text-zinc-300 dark:bg-zinc-900/60 dark:border-zinc-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Things worth reading / Topics followed */}
            <div className="p-5 border border-zinc-200/65 dark:border-zinc-850 rounded-xl bg-zinc-50/50 dark:bg-zinc-900/10 space-y-4">
              <span className="font-mono text-[9.5px] font-bold text-zinc-400 dark:text-zinc-505 uppercase tracking-wide block">
                Things Worth Reading / Topics Followed
              </span>
              <p className="font-sans text-[11px] text-zinc-500 leading-relaxed text-justify">
                A short list of intellectual development branches, modern RFCs, and engineering guidelines that shape my building criteria:
              </p>

              <div className="space-y-3 font-sans text-xs">
                {[
                  {
                    title: "AWS VPC Multi-AZ Micro-segments",
                    desc: "Isolating database clusters behind private networks and managing proxy routes via ALB target headers."
                  },
                  {
                    title: "Low-latency Telemetry Compression",
                    desc: "Reducing visual drone drift inside live GCS environments by moving parameters over UDP-based protocol streams."
                  },
                  {
                    title: "Diffie-Hellman Key Derivations",
                    desc: "Fusing asymmetric public exchanges with temporary symmetric AES blocks to secure web sockets against intrusion."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-0.5 text-justify">
                    <h5 className="font-mono text-[10.5px] font-semibold text-zinc-900 dark:text-zinc-200 flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{item.title}</span>
                    </h5>
                    <p className="text-[10px] text-zinc-500 pl-5 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE SEND DIRECT MESSAGE BLOCK */}
        <section id="contact-panel" className="scroll-mt-24 space-y-4 print:hidden">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-400">#06_</span>
            <h2 className="font-display font-bold text-lg md:text-xl text-zinc-900 dark:text-zinc-100">
              Leave a Message
            </h2>
          </div>

          <div className="pt-2 border-t border-zinc-200/55 dark:border-zinc-800/80">
            <form onSubmit={handleContactSubmit} className="space-y-4 max-w-xl">
              <p className="font-sans text-xs text-zinc-650 dark:text-zinc-400 leading-normal text-justify">
                If you are a recruiter, hiring manager, or developer looking to discuss low-latency networks, full-stack React projects, or work opportunities, drop an instant memo below!
              </p>
              
              <div className="space-y-1">
                <textarea
                  id="direct-message-input"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Hey Shahzaib, I saw your drone GCS deep dive and would love to connect about..."
                  rows={3}
                  className="w-full text-xs font-mono p-3 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-lg focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-650 tracking-wide leading-relaxed focus:ring-1 focus:ring-zinc-400 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400"
                  required
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                {messageSent ? (
                  <span className="text-[10px] font-mono text-emerald-500 flex items-center gap-1.5 animate-pulse">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Memo dispatched safely to client dashboard!</span>
                  </span>
                ) : (
                  <span className="text-[9px] font-mono text-zinc-400">
                    Self-signing client routing active • Fast response
                  </span>
                )}
                
                <button
                  id="submit-message-btn"
                  type="submit"
                  disabled={messageSent || !contactMessage.trim()}
                  className="flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] rounded-lg border tracking-wide transition-all duration-150 font-bold
                             bg-zinc-950 hover:bg-zinc-850 border-zinc-950 text-zinc-50 disabled:opacity-40
                             dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:border-zinc-100 dark:text-zinc-900"
                >
                  <Send className="w-3 h-3" />
                  <span>TRANSMIT MEMO</span>
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* PRINT EDUCATION RECORDS LISTING IN SPECIFICATION SHEET */}
        <section className="hidden print:block space-y-4 text-xs pt-2">
          <h3 className="text-sm font-mono font-bold uppercase underline pb-1">Academic Records</h3>
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="flex justify-between items-start mb-2">
              <div>
                <span className="font-bold">{edu.school}</span>
                <p className="italic text-[10.5px]">{edu.degree}</p>
              </div>
              <div className="text-right font-mono text-[10.5px]">
                <span>{edu.period} | {edu.location}</span>
              </div>
            </div>
          ))}
        </section>

        {/* BOTTOM GLOBAL FOOTER */}
        <footer className="pt-12 pb-6 border-t border-zinc-200/55 dark:border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-zinc-400 select-none print:hidden">
          <div className="flex items-center gap-1.5">
            <Code className="w-3.5 h-3.5 text-zinc-500" />
            <span>© 2026 Shahzaib Muhammad Akram. All rights copyleft.</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-[9.5px] opacity-75 hover:opacity-100 hover:text-amber-500 dark:hover:text-amber-400 transition-all duration-200 cursor-help" title="If my calculations are correct, when this baby hits 88 mph, you're gonna see some serious stuff.">
              <span>⏱️ 1.21 GW · 88 MPH</span>
            </div>
            <span className="text-zinc-300 dark:text-zinc-800">•</span>
            <div className="flex items-center gap-1">
              <span>Made with React 19 & Tailwind v4</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500/80 animate-pulse ml-0.5" />
            </div>
          </div>
        </footer>

      </main>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            id="back-to-top-btn"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 p-2.5 rounded-full bg-zinc-900 border border-zinc-805 text-zinc-100 hover:text-white dark:bg-white dark:border-zinc-200 dark:text-zinc-900 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer group flex items-center justify-center"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-250" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
