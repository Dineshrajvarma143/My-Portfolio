"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Shield, Cpu, Volume2, VolumeX, Square } from "lucide-react";

interface HUDNavProps {
  currentTheme: "cyan" | "amber" | "crimson";
  onThemeChange: (theme: "cyan" | "amber" | "crimson") => void;
  audioEnabled: boolean;
  onAudioToggle: () => void;
  playSynthSound: (freq?: number, duration?: number, type?: OscillatorType) => void;
}

export default function HUDNav({
  currentTheme,
  onThemeChange,
  audioEnabled,
  onAudioToggle,
  playSynthSound,
}: HUDNavProps) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [activeSection, setActiveSection] = useState("hero");

  // Format and update clock telemetry
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      setDate(
        now.toLocaleDateString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simple scroll spy to update active nav tab
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "skills", "projects", "timeline", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    playSynthSound(900, 0.04, "sine");
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const changeTheme = (theme: "cyan" | "amber" | "crimson") => {
    onThemeChange(theme);
    playSynthSound(600, 0.08, "triangle");
  };

  const toggleSound = () => {
    onAudioToggle();
    // Play a brief sound if we are enabling it
    if (!audioEnabled) {
      setTimeout(() => {
        try {
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(1000, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.15);
        } catch (e) {}
      }, 50);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[rgb(var(--hud-color-bg))] border-b border-[rgb(var(--hud-color-primary))] border-opacity-20 backdrop-blur-md select-none font-mono">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Side: System Logo & Core Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center p-1.5 border border-[rgb(var(--hud-color-primary))] border-opacity-35 bg-[rgba(var(--hud-color-primary),0.05)] rounded-sm">
            <Cpu className="w-5 h-5 text-[rgb(var(--hud-color-primary))] animate-pulse" />
          </div>
          <div>
            <h1 className="font-hud text-xs md:text-sm font-black tracking-widest text-[rgb(var(--hud-color-primary))] hud-glow-text leading-none">
              STARK_NET // PROTOCOL.v85
            </h1>
            <p className="text-[8px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest mt-1">
              GUEST ACCESS: <span className="text-[rgb(var(--hud-color-primary))]">RBAC_LEVEL_01</span>
            </p>
          </div>
        </div>

        {/* Center: Holographic Navigation tabs */}
        <nav className="flex items-center flex-wrap justify-center gap-1 md:gap-2">
          {[
            { id: "hero", label: "01_INIT" },
            { id: "skills", label: "02_CORE" },
            { id: "projects", label: "03_VAULT" },
            { id: "timeline", label: "04_TRACE" },
            { id: "contact", label: "05_POST" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1 text-[10px] md:text-xs font-semibold tracking-widest uppercase border transition-all duration-300 relative clip-hud-corner-sm ${
                activeSection === item.id
                  ? "bg-[rgba(var(--hud-color-primary),0.15)] border-[rgb(var(--hud-color-primary))] text-[rgb(var(--hud-color-primary))] hud-glow-text"
                  : "border-transparent text-[rgb(var(--hud-color-primary))] text-opacity-60 hover:text-opacity-100 hover:bg-[rgba(var(--hud-color-primary),0.04)]"
              }`}
            >
              {activeSection === item.id && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[rgb(var(--hud-color-primary))] rounded-full"></span>
              )}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Side: System Telemetry, Sound & Theme Selection */}
        <div className="flex items-center flex-wrap justify-end gap-3 text-[10px] text-[rgb(var(--hud-color-primary))] border-t md:border-t-0 border-[rgba(var(--hud-color-primary),0.1)] pt-2 md:pt-0 w-full md:w-auto">
          
          {/* Live system clock */}
          <div className="flex flex-col items-end pr-3 border-r border-[rgb(var(--hud-color-primary))] border-opacity-25 leading-none">
            <span className="text-white text-opacity-90">{time || "00:00:00"}</span>
            <span className="text-[7px] text-opacity-40 mt-0.5">{date || "01/01/2026"}</span>
          </div>

          {/* Theme Palette controls */}
          <div className="flex items-center gap-1.5 border-r border-[rgb(var(--hud-color-primary))] border-opacity-25 pr-3">
            <button
              onClick={() => changeTheme("cyan")}
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all ${
                currentTheme === "cyan" ? "border-white bg-[#00f0ff]" : "border-transparent bg-[#00f0ff] opacity-40 hover:opacity-75"
              }`}
              title="Cyan Energy Theme"
            />
            <button
              onClick={() => changeTheme("amber")}
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all ${
                currentTheme === "amber" ? "border-white bg-[#ff9d00]" : "border-transparent bg-[#ff9d00] opacity-40 hover:opacity-75"
              }`}
              title="Amber Warning Theme"
            />
            <button
              onClick={() => changeTheme("crimson")}
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all ${
                currentTheme === "crimson" ? "border-white bg-[#ff2a2a]" : "border-transparent bg-[#ff2a2a] opacity-40 hover:opacity-75"
              }`}
              title="Crimson Hulkbuster Theme"
            />
          </div>

          {/* Sound FX status controller */}
          <button
            onClick={toggleSound}
            className={`p-1 border border-opacity-35 transition-all flex items-center gap-1.5 px-2 rounded-sm ${
              audioEnabled
                ? "border-[rgb(var(--hud-color-primary))] text-[rgb(var(--hud-color-primary))] bg-[rgba(var(--hud-color-primary),0.05)]"
                : "border-red-500/30 text-red-500 opacity-60 hover:opacity-100"
            }`}
            title={audioEnabled ? "Sound Effects ON" : "Sound Effects OFF"}
          >
            {audioEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[8px] tracking-wider font-bold">FX_ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="text-[8px] tracking-wider font-bold">FX_OFF</span>
              </>
            )}
          </button>
        </div>
        
      </div>
    </header>
  );
}
