# Shahzaib Muhammad Akram — Software Engineering Portfolio

A modern, high-performance, and interactive portfolio application engineered with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**. Designed with an anti-slop aesthetic featuring interactive systems simulators (AI voice agent, drone telemetry, cryptographic handshakes, and AWS cloud auto-scaling), command palette navigation, deep-dive architectural case studies, and complete resume export tools.

---

## ✨ Features

- **Interactive Pipeline Sandbox:** Live terminal simulator executing realistic pipelines for:
  - 🤖 **AI Outbound Voice Agent** (OpenAI Realtime + Amazon Chime PSTN audio pipeline)
  - 🛰️ **Drone BVLOS Telemetry** (Cellular MAVLink, WebRTC video streaming & OpenCV defect detection)
  - 🔐 **End-to-End Cryptography** (Diffie-Hellman key exchange, AES-256-GCM symmetric session handshakes)
  - ☁️ **AWS Cloud Stress & Autoscaling** (Multi-AZ VPC, ALB target group scaling, and RDS health checks)
- **Deep-Dive Case Study ("Inside the Drone Build"):** Slide-based architectural breakdown exploring low-latency decoupled routing, packet engines, computer vision defect inspection, and cellular protocol optimizations.
- **Command Palette (`⌘K` / `Ctrl+K`):** Fast keyboard-driven navigation to search projects, trigger simulator profiles, toggle themes, and copy contact coordinates.
- **Dynamic Bento Grid Layout:** High-density, accessible layout displaying real-time availability, geographical coordinates, latest engineering roles, and social handles.
- **Resume & Print Engine:** 
  - One-click PDF download (`/public/Shahzaib_Muhammad_Akram_Resume.pdf`).
  - Machine-readable JSON resume export.
  - Dedicated print-optimized CSS layout for physical printing or browser PDF rendering.
- **Light / Dark Mode:** Custom-engineered zero-glitch theme switcher with persistent storage and system theme detection.
- **Custom Precision Cursor:** Interactive magnetic custom cursor with hover detection for interactive elements.

---

## 🛠️ Tech Stack

- **Framework:** React 19, TypeScript
- **Styling:** Tailwind CSS v4 (@tailwindcss/vite)
- **Motion & Animations:** Motion (`motion/react`)
- **Icons:** Lucide React
- **Build Tool:** Vite 6
- **Runtime:** Node.js

---

## 📁 Project Structure

```
├── public/
│   ├── favicon.svg
│   └── Shahzaib_Muhammad_Akram_Resume.pdf
├── src/
│   ├── components/
│   │   ├── CommandPalette.tsx       # ⌘K / Ctrl+K modal & keyboard navigation
│   │   ├── ContactCard.tsx          # Copyable digital coordinates & contact actions
│   │   ├── CustomCursor.tsx         # Responsive interactive cursor
│   │   ├── InteractiveTerminal.tsx  # Live terminal execution simulator
│   │   ├── ProjectDeepDive.tsx      # Case study slide deck & technical breakdown
│   │   └── ThemeToggle.tsx          # Dark / Light theme switcher
│   ├── App.tsx                      # Main portfolio layout and view orchestration
│   ├── data.ts                      # Core profile, experience, projects, and skills data
│   ├── index.css                    # Tailwind v4 import & print stylesheets
│   ├── main.tsx                     # React application root
│   └── types.ts                     # TypeScript interfaces and type definitions
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18.0.0 or later recommended)
- **npm**, **pnpm**, or **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ShahzaibAkram2450/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000` (or `http://localhost:5173`).

---

## 📜 Available Scripts

- `npm run dev` — Starts the local Vite development server.
- `npm run build` — Type-checks and compiles the production build to `dist/`.
- `npm run preview` — Locally previews the compiled production build.
- `npm run lint` — Runs TypeScript compiler checks (`tsc --noEmit`).

---

## 📄 License & Attribution

Distributed under the Apache-2.0 License. Designed and built by **Shahzaib Muhammad Akram**.
