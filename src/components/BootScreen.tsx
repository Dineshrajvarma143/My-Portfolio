"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Shield, AlertTriangle } from "lucide-react";

interface BootScreenProps {
  onComplete: () => void;
  audioEnabled: boolean;
  playSynthSound: (freq?: number, duration?: number, type?: OscillatorType) => void;
}

export default function BootScreen({
  onComplete,
  audioEnabled,
  playSynthSound,
}: BootScreenProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [bootPhase, setBootPhase] = useState<"logging" | "authorizing" | "ready">("logging");
  const scrollRef = useRef<HTMLDivElement>(null);

  const bootLogs = [
    "STARK INDUSTRIES PROTOCOL SECURE BOOT v85.109...",
    "SECURE SYSTEM ENCLAVE ACCESS GRANTED.",
    "LOADING SYS_ARCH: x86_64_STARK_CORE",
    "INITIALIZING PORTFOLIO ENGINE (NEXT.js v16.2)...",
    "CONNECTING BACKEND RESOURCE DATABASE...",
    "DB_INFO: postgresql://dinesh:******@db.stark.net:5432/django_portfolio",
    "STATUS: ESTABLISHED [POOL SIZE: 20]",
    "IMPORTING DRF CORE MIDDLEWARES...",
    "LOADING RESTful API SCHEMA (endpoints: /api/v1/skills, /api/v1/projects)...",
    "ENABLING RBAC (Role-Based Access Control) ENCRYPTED SESSION...",
    "SYS_LOG: Audit logs initialized. Target: dineshrajvarma143/portfolio-logs",
    "DECRYPTING CANDIDATE DATA PACKETS...",
    "PACKET_0: Penugonda Dinesh Raj Varma (Python Backend Developer)",
    "PACKET_1: Experience: IMCS Group (Software Intern)",
    "PACKET_2: E-Signature Sys | Blog App | Crop Robot",
    "PACKET_3: Competencies: REST APIs, DB Design, Django, DRF, PostgreSQL, RBAC, Audit Logging",
    "CORE PARAMETERS OPTIMAL.",
    "SYNCHRONIZING INTERACTIVE HUD INTERFACE...",
  ];

  // Print logs sequentially
  useEffect(() => {
    let logIndex = 0;
    const printLog = () => {
      if (logIndex < bootLogs.length) {
        const logToAppend = bootLogs[logIndex];
        setLogs((prev) => [...prev, logToAppend]);
        
        // Play synth click for each printed log
        if (audioEnabled) {
          playSynthSound(300 + logIndex * 60, 0.02, "sine");
        }
        
        logIndex++;
        
        // Auto scroll terminal logs
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }

        setTimeout(printLog, 150 + Math.random() * 200);
      } else {
        setTimeout(() => {
          setBootPhase("authorizing");
          if (audioEnabled) {
            playSynthSound(880, 0.25, "triangle");
          }
        }, 600);
      }
    };
    printLog();
  }, []);

  // Run progress bar once logs finish
  useEffect(() => {
    if (bootPhase === "authorizing") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setBootPhase("ready");
              if (audioEnabled) {
                playSynthSound(1200, 0.15, "sine");
                setTimeout(() => playSynthSound(1500, 0.3, "sine"), 100);
              }
            }, 800);
            return 100;
          }
          const increment = Math.floor(Math.random() * 10) + 5;
          if (audioEnabled && Math.random() > 0.4) {
            playSynthSound(600 + prev * 8, 0.015, "sawtooth");
          }
          return Math.min(prev + increment, 100);
        });
      }, 80);
      return () => clearInterval(interval);
    }
  }, [bootPhase]);

  // Handle final boot entry
  const handleSystemEnter = () => {
    if (audioEnabled) {
      playSynthSound(1000, 0.05, "sine");
      setTimeout(() => playSynthSound(1800, 0.4, "sine"), 50);
    }
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-[#030304] flex flex-col items-center justify-center p-4 font-mono text-[rgb(var(--hud-color-primary))] text-opacity-95 select-none scanline">
      
      {/* Background Matrix-like HUD Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none hud-grid-bg"></div>

      <div className="w-full max-w-2xl border border-[rgb(var(--hud-color-primary))] border-opacity-30 bg-[#07080b] p-6 rounded-sm relative hud-glow-border">
        
        {/* Decorative elements */}
        <div className="absolute top-2 right-2 text-[7px] opacity-40">
          SYS_STATUS // BOOTING
        </div>
        <div className="absolute bottom-2 left-2 text-[7px] opacity-30 flex gap-2">
          <span>COORDS: 42.109 / -89.320</span>
          <span>INIT_PORTFOLIO.BIN</span>
        </div>

        {/* Header Terminal details */}
        <div className="flex items-center gap-2 border-b border-[rgb(var(--hud-color-primary))] border-opacity-25 pb-3 mb-4 text-xs font-bold font-hud uppercase tracking-wider text-[rgb(var(--hud-color-primary))] hud-glow-text">
          <Terminal className="w-4 h-4" />
          <span>SYS_BOOT // STARK_NET SECURE INTERFACE</span>
        </div>

        {/* Boot Phase 1: Terminal Log Printing */}
        {bootPhase === "logging" && (
          <div 
            ref={scrollRef}
            className="h-64 overflow-y-auto space-y-1.5 text-[10px] md:text-xs leading-relaxed text-[rgb(var(--hud-color-primary))] text-opacity-80 pr-2 scrollbar-none"
          >
            {logs.map((log, index) => (
              <div key={index} className="flex gap-2">
                <span className="opacity-40">[{index.toString().padStart(2, "0")}]</span>
                <span className={log.startsWith("STATUS:") ? "text-green-400 font-semibold" : log.startsWith("SYS_LOG:") ? "text-amber-400" : ""}>
                  {log}
                </span>
              </div>
            ))}
            <div className="w-1.5 h-3.5 bg-[rgb(var(--hud-color-primary))] inline-block animate-pulse"></div>
          </div>
        )}

        {/* Boot Phase 2: Decryption / Authorizing Progress bar */}
        {bootPhase === "authorizing" && (
          <div className="h-64 flex flex-col items-center justify-center space-y-6">
            <div className="text-center space-y-2">
              <Shield className="w-10 h-10 mx-auto animate-pulse text-[rgb(var(--hud-color-primary))]" />
              <h3 className="font-hud uppercase tracking-widest text-sm font-black">
                DECRYPTING ENCRYPTED SESSION
              </h3>
              <p className="text-[10px] text-opacity-50 text-[rgb(var(--hud-color-primary))] uppercase">
                AUTHORIZING CREDENTIALS AS: guest_user
              </p>
            </div>
            
            {/* Custom progress gauge */}
            <div className="w-4/5">
              <div className="flex justify-between text-[10px] mb-1 font-semibold">
                <span>SECTOR_DECRYPT_STATUS</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-[rgba(var(--hud-color-primary),0.1)] border border-[rgb(var(--hud-color-primary))] border-opacity-35 p-0.5 rounded-sm">
                <motion.div
                  className="h-2 bg-[rgb(var(--hud-color-primary))] relative"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                  style={{
                    boxShadow: "0 0 8px rgba(var(--hud-color-primary), 0.7)",
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Boot Phase 3: Launch Interface confirmation */}
        {bootPhase === "ready" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-64 flex flex-col items-center justify-center space-y-6"
          >
            <div className="text-center space-y-2">
              <h3 className="font-hud uppercase tracking-widest text-base font-black text-green-400 hud-glow-text">
                DECRYPTION COMPLETED
              </h3>
              <p className="text-[10px] text-opacity-65 text-[rgb(var(--hud-color-primary))] uppercase px-6 text-center leading-relaxed">
                SESSION GRANTED. DINESH RAJ VARMA SYSTEM DATABASE SYNCED. HUD MATRIX LOADED SUCCESSFULLY.
              </p>
            </div>

            <button
              onClick={handleSystemEnter}
              className="px-6 py-2 border border-green-500 bg-green-500/10 hover:bg-green-500/25 text-green-400 font-hud tracking-widest text-xs uppercase cursor-pointer rounded-sm transition-all duration-300 transform active:scale-95 flex items-center gap-2"
              style={{
                boxShadow: "0 0 15px rgba(34, 197, 94, 0.25)",
              }}
            >
              <span>ACCESS PROTOCOL DECK</span>
            </button>
          </motion.div>
        )}

        {/* System Bypass / Skip Button */}
        <div className="mt-6 flex justify-between items-center text-[10px] border-t border-[rgb(var(--hud-color-primary))] border-opacity-20 pt-4">
          <div className="flex items-center gap-1.5 opacity-40">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            <span>SYSTEM ENCLAVE: SECURED</span>
          </div>
          <button
            onClick={onComplete}
            className="text-[rgb(var(--hud-color-primary))] text-opacity-50 hover:text-opacity-100 hover:underline transition-all uppercase tracking-widest"
          >
            [ BYPASS BOOT SEQUENCE ]
          </button>
        </div>

      </div>
    </div>
  );
}
