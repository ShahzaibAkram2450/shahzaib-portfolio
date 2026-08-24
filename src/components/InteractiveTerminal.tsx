/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon, Play, Square, Settings, RefreshCw, Radio } from "lucide-react";

interface TerminalStep {
  text: string;
  type: "info" | "success" | "warn" | "error" | "telemetry";
}

const PLOTS = {
  "ai-agent": [
    { text: "Initializing AI Outbound Voice Agent (OpenAI Realtime + Amazon Chime PSTN)...", type: "info" },
    { text: "Connecting to MVM Dispute Database (MongoDB) ... target case #DISP-89241 loaded.", type: "success" },
    { text: "Dialing payer claims representative via Amazon Chime Voice Connector (+1 800-555-0199)...", type: "info" },
    { text: "SIP Session established: Call connected. 200 OK via PSTN Gateway.", type: "success" },
    { text: "Opening bidirectional WebSocket audio pipeline to OpenAI Realtime API (gpt-4o-realtime)...", type: "info" },
    { text: "[AUDIO IN] Payer Rep: 'Thank you for calling Provider Relations, what is the dispute ID?'", type: "telemetry" },
    { text: "[AGENT REASONING] Querying MVM Portal for IDR certified claim details...", type: "info" },
    { text: "[TOOL CALL] getClaimDetails({ caseId: 'DISP-89241' }) => Plan: Aetna, NSA Amount: $4,250.00", type: "success" },
    { text: "[AUDIO OUT] Agent: 'Calling regarding case DISP-89241 under the No Surprises Act. The determination was issued on June 12th for $4,250.00.'", type: "telemetry" },
    { text: "[AUDIO IN] Payer Rep: 'Let me pull that up... Yes, the post-determination check was issued yesterday.'", type: "telemetry" },
    { text: "[STATE SYNC] Updating MVM Portal case status to 'PAYMENT_CONFIRMED' with call recording audio URL...", type: "success" },
    { text: "Call completed gracefully. Duration: 1m 42s. Disposition logged to MongoDB.", type: "success" }
  ],
  drone: [
    { text: "Establishing secure WebSocket to Drone Node at tcp://121.32.12.89:3334 ...", type: "info" },
    { text: "Connection successfully handshaked over cellular LTE-A band.", type: "success" },
    { text: "Starting parameter polling via MAVLink (SysID: 1, CompID: 1)...", type: "info" },
    { text: "[MAVLink] SYS: Heartbeat received (Type: Quadrotor, Autopilot: PX4)", type: "success" },
    { text: "GPS Fix Code: 3D_FIX, Satellite Count: 16 [HDOP: 0.85]", type: "telemetry" },
    { text: "[TELEMETRY CODE] Lat: 33.68442 | Lng: 73.04791 | Alt: 45.2m", type: "telemetry" },
    { text: "[TELEMETRY POWER] Volt: 15.42V | Capacity: 88% | Current output: 14.2A", type: "telemetry" },
    { text: "[TELEMETRY ATT] Roll: -0.42° | Pitch: +1.28° | Yaw: 182.4°", type: "telemetry" },
    { text: "Negotiating WebRTC PeerConnection for HD video stream...", type: "info" },
    { text: "[SDP] Dispatched local browser offer (WebRTC v1.4)...", type: "info" },
    { text: "[SDP] Received secure hardware encoder answer from remote GStreamer stream.", type: "success" },
    { text: "WebRTC peer stream established. Video buffer flowing [Full HD / 30 FPS / H.264]", type: "success" },
    { text: "Activating real-time OpenCV Defect Detection contour grid...", type: "info" },
    { text: "Processing frame contours for photovoltaic surface boundaries...", type: "info" },
    { text: "[CV ENGINE] Hotspot detection scan completed. Anomalies found: 0. Status: SECURE.", type: "success" },
    { text: "Drone reporting: Autonomous flight waypoint mapped to segment #9 ... ok.", type: "success" }
  ],
  cryptography: [
    { text: "Initializing End-to-End Encrypted Handshake Protocol...", type: "info" },
    { text: "Generating 2048-bit Diffie-Hellman prime parameters (p, g)...", type: "info" },
    { text: "Client generated custom local Private Key (a) & derived Public Key (A).", type: "success" },
    { text: "Writing Public Key (A) to active websocket channels...", type: "info" },
    { text: "Peer received Client A, and responded with Peer Public Key (B).", type: "success" },
    { text: "Computing SHA-256 Master Key Secret: K = B^a mod p ... successfully calculated.", type: "success" },
    { text: "Deriving symmetric session keys: client_write_key, client_write_mac...", type: "info" },
    { text: "AES-256-GCM symmetric session encryption live. Cipher: AES_GCM_HKDF", type: "success" },
    { text: "[E2EE PLAIN] Local: 'Dispute Brief certified and dispatched to IDR Portal' ... dispatching.", type: "info" },
    { text: "[E2EE CIPHER] Sent: 'u37/dfX+m92p1DksSgRmsb2q3P8nklSdf2u6jdf2s7Dsf=='", type: "warn" },
    { text: "[E2EE DECRYPT] Peer responses: Decrypted successfully to match parent text. [OK]", type: "success" }
  ],
  cloud: [
    { text: "Triggering AWS student records highly available system audit...", type: "info" },
    { text: "Detecting network boundaries... VPC id vpc-08a6b12d8a9f", type: "info" },
    { text: "Isolated subnets matched: sub-pub-a (active), sub-priv-db-b (healthy), sub-priv-db-c (healthy)", type: "success" },
    { text: "Polling Amazon Route 53 record sets: domain mapped with low-TTL proxying.", type: "info" },
    { text: "Testing Application Load Balancer configurations (Cross-AZ balancing live)...", type: "info" },
    { text: "Contacting primary database: Multi-AZ RDS instance primary status [SYNC MASTER - OK]", type: "success" },
    { text: "Commencing load benchmark test via ApacheBench (10,000 requests, concurrency 100)...", type: "warn" },
    { text: "[STRESS] Request concurrency at peak. Average response time: 14ms", type: "telemetry" },
    { text: "[ALB HEALTH] Target instance CPU load exceeded 75%. Triggering Auto Scaling group event.", type: "warn" },
    { text: "[AWS ORCHESTRATOR] Scaling action: Launching EC2 Instance 'i-0b5c13e9a4f21' in AZ-ap-south-1b...", type: "success" },
    { text: "Scaling completed. DNS weights distributed. Health status returning to GREEN.", type: "success" }
  ]
};

export type SessionType = "ai-agent" | "drone" | "cryptography" | "cloud";

interface InteractiveTerminalProps {
  initialSession?: SessionType;
}

export default function InteractiveTerminal({ initialSession }: InteractiveTerminalProps) {
  const [session, setSession] = useState<SessionType>(initialSession || "ai-agent");
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<TerminalStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialSession) {
      setSession(initialSession);
    }
  }, [initialSession]);

  useEffect(() => {
    // Reset whenever session changes
    setIsRunning(false);
    setLogs([]);
    setCurrentStepIndex(0);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [session]);

  const handleStart = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([{ text: `Starting ${session.toUpperCase()} pipeline execution...`, type: "info" }]);
    setCurrentStepIndex(0);
  };

  const handleStop = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setLogs((prev) => [...prev, { text: "Emulation safely terminated by operator.", type: "error" }]);
  };

  const handleClear = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setLogs([]);
    setCurrentStepIndex(0);
  };

  useEffect(() => {
    if (!isRunning) return;

    const steps = PLOTS[session];
    if (currentStepIndex >= steps.length) {
      setIsRunning(false);
      setLogs((prev) => [...prev, { text: "Pipeline execution completed successfully. Status: IDLE.", type: "success" }]);
      return;
    }

    const delay = Math.floor(Math.random() * 500) + 700;
    timerRef.current = setTimeout(() => {
      setLogs((prev) => [...prev, steps[currentStepIndex] as TerminalStep]);
      setCurrentStepIndex((prev) => prev + 1);
    }, delay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, currentStepIndex, session]);

  // Scroll to bottom on log additions
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section id="terminal-simulator" className="border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden bg-stone-100 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 font-mono text-xs shadow-sm shadow-zinc-100 dark:shadow-none transition-colors duration-300">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-200/80 border-b border-zinc-300 dark:bg-zinc-900 dark:border-zinc-800 select-none">
        <div className="flex items-center gap-2">
          {/* Mock Mac Circles */}
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          </div>
          <div className="flex items-center gap-1.5 ml-2.5 text-zinc-650 dark:text-zinc-400 text-[10px] font-medium">
            <TerminalIcon className="w-3.5 h-3.5 text-zinc-500" />
            <span>shahzaib@fast-node-G1: ~/engineering-pipelines</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-zinc-500">
          <span className="animate-pulse flex items-center gap-1">
            <Radio className={`w-3 h-3 ${isRunning ? "text-emerald-500 dark:text-emerald-400" : "text-zinc-450 dark:text-zinc-600"}`} />
            {isRunning ? "Live Stream Active" : "Interactive Sandbox Ready"}
          </span>
        </div>
      </div>

      {/* Terminal Tools Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 border-b border-zinc-200 dark:border-zinc-850 bg-stone-50 dark:bg-zinc-900/60">
        {/* Selector Toggles */}
        <div className="flex flex-wrap items-center gap-1 text-[10px] bg-white dark:bg-zinc-950 rounded-lg p-0.5 border border-zinc-200 dark:border-zinc-800">
          {(["ai-agent", "drone", "cryptography", "cloud"] as const).map((opt) => (
            <button
              id={`term-opt-${opt}`}
              key={opt}
              disabled={isRunning}
              onClick={() => setSession(opt)}
              className={`px-2.5 py-1 rounded transition-all duration-200 uppercase disabled:opacity-40 cursor-pointer
                ${session === opt
                  ? "bg-zinc-950 text-white dark:bg-zinc-800 dark:text-zinc-50 font-bold shadow-sm"
                  : "text-zinc-500 hover:text-zinc-850 dark:text-zinc-500 dark:hover:text-zinc-300"
                }`}
            >
              {opt === "ai-agent" ? "AI Voice Agent" : opt === "drone" ? "Drone Telemetry" : opt === "cryptography" ? "E2EE Crypto" : "AWS Scaling"}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          {!isRunning ? (
            <button
              id="term-start-btn"
              onClick={handleStart}
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-zinc-50 text-[10px] font-semibold transition-all duration-155 cursor-pointer shadow-sm"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>EXECUTE</span>
            </button>
          ) : (
            <button
              id="term-stop-btn"
              onClick={handleStop}
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-rose-600 hover:bg-rose-700 text-zinc-50 text-[10px] font-semibold transition-all duration-155 cursor-pointer shadow-sm animate-pulse"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>TERMINATE</span>
            </button>
          )}

          <button
            id="term-clear-btn"
            onClick={handleClear}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-200/80 hover:bg-zinc-200/60 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:hover:text-zinc-100 text-zinc-650 dark:text-zinc-450 text-[10px] transition-all duration-150 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Terminal Screen Console */}
      <div
        ref={scrollRef}
        className="h-[250px] overflow-y-auto px-4 py-3 leading-6 scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-800 scrollbar-track-stone-50 dark:scrollbar-track-zinc-950 font-mono text-[11px] space-y-1.5 bg-white dark:bg-zinc-950/90 shadow-inner"
      >
        {logs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-650 select-none space-y-1.5">
            <Settings className="w-5 h-5 text-zinc-400 dark:text-zinc-700 animate-spin-slow" />
            <span className="text-[10px]">Select a project profile from the menu above.</span>
            <span className="text-[9px]">Click [EXECUTE] to pipe live system logs and audio streams.</span>
          </div>
        ) : (
          logs.map((log, idx) => {
            let color = "text-zinc-700 dark:text-zinc-300";
            let prefix = "❯_";
            if (log.type === "success") {
              color = "text-emerald-600 dark:text-emerald-400";
              prefix = "✔_";
            } else if (log.type === "warn") {
              color = "text-amber-600 dark:text-amber-400 animate-medium-pulse";
              prefix = "⚠_";
            } else if (log.type === "error") {
              color = "text-rose-600 dark:text-rose-500 font-bold";
              prefix = "✖_";
            } else if (log.type === "telemetry") {
              color = "text-indigo-600 dark:text-indigo-400 font-light italic";
              prefix = "📥_";
            }

            return (
              <div key={idx} className={`${color} break-all flex items-start gap-1`}>
                <span className="text-zinc-400 dark:text-zinc-650 select-none shrink-0">{prefix}</span>
                <span>{log.text}</span>
              </div>
            );
          })
        )}
      </div>

      {/* Terminal Footer Info Line */}
      <div className="px-4 py-1.5 bg-stone-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 text-[9px] text-zinc-500 select-none flex items-center justify-between">
        <span>Terminal Host: localhost // Node.js v22.14.0</span>
        <span>
          {session === "ai-agent"
            ? "OPENAI_REALTIME_CHIME_PSTN"
            : session === "drone"
            ? "CELLULAR_MQTT_GCS"
            : session === "cryptography"
            ? "E2EE_SOCKET_DH_AES"
            : "AWS_ALB_HA_STRESS"}
        </span>
      </div>
    </section>
  );
}
