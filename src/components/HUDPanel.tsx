"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface HUDPanelProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  status?: "ONLINE" | "STABLE" | "SYNCED" | "STANDBY" | "CRITICAL";
  telemetryCode?: string;
}

export default function HUDPanel({
  title,
  subtitle,
  children,
  className = "",
  status = "ONLINE",
  telemetryCode = "STARK-SYS-A7",
}: HUDPanelProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  // Generate slow shifting coordinates for the HUD panel decoration
  useEffect(() => {
    const interval = setInterval(() => {
      setCoords({
        x: Math.floor(Math.random() * 1000),
        y: Math.floor(Math.random() * 1000),
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (s: string) => {
    switch (s) {
      case "ONLINE":
      case "STABLE":
      case "SYNCED":
        return "text-[rgb(var(--hud-color-primary))]";
      case "STANDBY":
        return "text-amber-500";
      case "CRITICAL":
        return "text-red-500 animate-pulse";
      default:
        return "text-[rgb(var(--hud-color-primary))]";
    }
  };

  return (
    <div
      className={`relative bg-opacity-40 bg-[rgb(var(--hud-color-panel))] border border-opacity-30 border-[rgb(var(--hud-color-primary))] backdrop-blur-md p-5 rounded-sm hover:border-opacity-65 transition-all duration-300 group ${className}`}
      style={{
        boxShadow: "0 0 15px rgba(var(--hud-color-primary), 0.03)",
      }}
    >
      {/* Decorative Corner Brackets */}
      <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[rgb(var(--hud-color-primary))] opacity-75 group-hover:opacity-100 transition-opacity"></span>
      <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[rgb(var(--hud-color-primary))] opacity-75 group-hover:opacity-100 transition-opacity"></span>
      <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[rgb(var(--hud-color-primary))] opacity-75 group-hover:opacity-100 transition-opacity"></span>
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[rgb(var(--hud-color-primary))] opacity-75 group-hover:opacity-100 transition-opacity"></span>

      {/* Decorative Grid Lines Overlay (Only visible on hover) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(var(--hud-color-primary),0.02)] to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Header section */}
      <div className="flex justify-between items-start border-b border-[rgb(var(--hud-color-primary))] border-opacity-20 pb-3 mb-4 select-none">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[rgb(var(--hud-color-primary))] rounded-full animate-pulse-slow"></span>
            <h3 className="font-hud uppercase tracking-wider text-sm font-bold text-[rgb(var(--hud-color-primary))] hud-glow-text">
              {title}
            </h3>
          </div>
          {subtitle && (
            <p className="font-mono text-[10px] text-opacity-50 text-[rgb(var(--hud-color-primary))] mt-0.5 uppercase tracking-widest">
              {subtitle}
            </p>
          )}
        </div>
        
        {/* Telemetry panel details */}
        <div className="text-right font-mono text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 leading-none">
          <div>LOC: {coords.x} / {coords.y}</div>
          <div className="mt-1 flex items-center justify-end gap-1">
            <span className={`font-bold ${getStatusColor(status)}`}>
              ● {status}
            </span>
            <span className="opacity-50">[{telemetryCode}]</span>
          </div>
        </div>
      </div>

      {/* Body content */}
      <div className="relative z-10 text-sm text-[rgb(var(--hud-color-primary))] text-opacity-80">
        {children}
      </div>

      {/* Futuristic Bottom Status Strip */}
      <div className="mt-4 flex justify-between items-center text-[8px] font-mono text-opacity-35 text-[rgb(var(--hud-color-primary))] border-t border-[rgb(var(--hud-color-primary))] border-opacity-10 pt-2 select-none pointer-events-none">
        <span>SYS_LOG_OK</span>
        <div className="flex gap-2">
          <span>BUFF_STABLE</span>
          <span>GRID.v4.0.1</span>
        </div>
      </div>
    </div>
  );
}
