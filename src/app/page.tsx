"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../data/portfolio";
import BootScreen from "../components/BootScreen";
import HUDNav from "../components/HUDNav";
import HUDPanel from "../components/HUDPanel";
import ArcReactor from "../components/ArcReactor";
import SkillsGrid from "../components/SkillsGrid";
import ProjectGrid from "../components/ProjectGrid";
import Timeline from "../components/Timeline";
import ContactForm from "../components/ContactForm";
import { Mail, Phone, MapPin, Terminal, Cpu, Database } from "lucide-react";
import { Github, Linkedin } from "../components/SocialIcons";

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<"cyan" | "amber" | "crimson">("cyan");
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Web Audio Synth Generator for HUD sounds
  const playSynthSound = (freq = 800, duration = 0.05, type: OscillatorType = "sine") => {
    if (!audioEnabled || typeof window === "undefined") return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // AudioContext blocked
    }
  };

  // Scroll to a section with a click sound
  const scrollToSection = (id: string) => {
    playSynthSound(900, 0.05, "sine");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`theme-${currentTheme} min-h-screen bg-[#050608] text-[#d1f4ff] font-sans relative overflow-x-hidden flex flex-col`}>
      {/* Visual Scanline Effect */}
      <div className="scanline pointer-events-none" />

      {/* Futuristic Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none hud-grid-bg z-0 animate-grid-pan"></div>

      {/* Subtle pulsing background aura */}
      <div 
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle, rgba(var(--hud-color-primary), 0.03) 0%, transparent 70%)`
        }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none z-0 transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle, rgba(var(--hud-color-secondary), 0.02) 0%, transparent 70%)`
        }}
      />

      <AnimatePresence mode="wait">
        {!booted ? (
          <BootScreen
            key="boot"
            audioEnabled={audioEnabled}
            playSynthSound={playSynthSound}
            onComplete={() => {
              setBooted(true);
              // Set audio to true upon completion of boot as a reward/authorization
              setAudioEnabled(true);
            }}
          />
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col flex-1"
          >
            {/* Top Navigation HUD panel */}
            <HUDNav
              currentTheme={currentTheme}
              onThemeChange={setCurrentTheme}
              audioEnabled={audioEnabled}
              onAudioToggle={() => setAudioEnabled(!audioEnabled)}
              playSynthSound={playSynthSound}
            />

            {/* Main Content Layout */}
            <main className="max-w-7xl mx-auto px-4 py-8 space-y-12 flex-1 w-full">
              
              {/* SECTION 1: HERO CONTAINER (INIT SECTION) */}
              <section id="hero" className="grid grid-cols-1 lg:grid-cols-3 gap-6 scroll-mt-20">
                {/* Profile Card & Info (2 cols) */}
                <div className="lg:col-span-2">
                  <HUDPanel
                    title="INITIALIZATION DECK"
                    subtitle="CORE IDENT RECORD"
                    status="ONLINE"
                    telemetryCode="STARK-ID-99"
                    className="h-full flex flex-col justify-between"
                  >
                    <div className="space-y-6 select-none font-mono">
                      
                      {/* Name & Title Header */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-50 tracking-widest uppercase">
                          <Terminal className="w-3.5 h-3.5" />
                          <span>SOURCE_PATH: Dineshrajvarma143/portfolio</span>
                        </div>
                        <h2 className="font-hud text-2xl md:text-4xl font-black text-white uppercase tracking-wider hud-glow-text leading-tight">
                          {portfolioData.personalInfo.name}
                        </h2>
                        <div className="flex flex-wrap gap-2 text-xs md:text-sm font-semibold text-[rgb(var(--hud-color-primary))] uppercase tracking-widest">
                          <span className="flex items-center gap-1.5">
                            <Cpu className="w-4 h-4 shrink-0" />
                            {portfolioData.personalInfo.title}
                          </span>
                          <span className="text-opacity-50">|</span>
                          <span className="flex items-center gap-1.5 text-opacity-90">
                            <Database className="w-4 h-4 shrink-0 text-[rgb(var(--hud-color-secondary))]" />
                            {portfolioData.personalInfo.subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Brief Bio summary description */}
                      <p className="text-xs md:text-sm text-[rgb(var(--hud-color-primary))] text-opacity-80 leading-relaxed border-l-2 border-[rgb(var(--hud-color-primary))] border-opacity-30 pl-4 py-1">
                        {portfolioData.personalInfo.summary}
                      </p>

                      {/* Micro info parameters grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-70">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[rgb(var(--hud-color-primary))] opacity-60" />
                          <span>LOC: {portfolioData.personalInfo.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[rgb(var(--hud-color-primary))] opacity-60" />
                          <span>SYS_TEL: {portfolioData.personalInfo.phone}</span>
                        </div>
                      </div>

                      {/* Interactive CTA buttons & Social Anchors */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[rgb(var(--hud-color-primary))] border-opacity-15">
                        
                        {/* Call to Actions */}
                        <div className="flex gap-3">
                          <button
                            onClick={() => scrollToSection("projects")}
                            className="px-4 py-2 bg-[rgb(var(--hud-color-primary))] hover:bg-opacity-85 text-black font-hud tracking-wider text-xs uppercase cursor-pointer transition-all duration-300 rounded-sm font-black active:scale-95 shadow-[0_0_15px_rgba(var(--hud-color-primary),0.25)]"
                          >
                            ACCESS_VAULT
                          </button>
                          <button
                            onClick={() => scrollToSection("contact")}
                            className="px-4 py-2 border border-[rgb(var(--hud-color-primary))] border-opacity-30 hover:border-opacity-80 bg-[rgba(var(--hud-color-primary),0.02)] hover:bg-[rgba(var(--hud-color-primary),0.08)] font-hud tracking-wider text-xs uppercase cursor-pointer transition-all duration-300 rounded-sm font-bold active:scale-95"
                          >
                            DISPATCH_POST
                          </button>
                        </div>

                        {/* Social connections */}
                        <div className="flex items-center gap-2">
                          <a
                            href={portfolioData.personalInfo.github}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => playSynthSound(800, 0.05)}
                            className="p-2 border border-[rgb(var(--hud-color-primary))] border-opacity-25 hover:border-opacity-75 rounded-sm hover:bg-[rgba(var(--hud-color-primary),0.08)] text-[rgb(var(--hud-color-primary))] transition-all"
                            title="Github Network Node"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                          <a
                            href={portfolioData.personalInfo.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => playSynthSound(800, 0.05)}
                            className="p-2 border border-[rgb(var(--hud-color-primary))] border-opacity-25 hover:border-opacity-75 rounded-sm hover:bg-[rgba(var(--hud-color-primary),0.08)] text-[rgb(var(--hud-color-primary))] transition-all"
                            title="LinkedIn Network Node"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                          <a
                            href={`mailto:${portfolioData.personalInfo.email}`}
                            onClick={() => playSynthSound(800, 0.05)}
                            className="p-2 border border-[rgb(var(--hud-color-primary))] border-opacity-25 hover:border-opacity-75 rounded-sm hover:bg-[rgba(var(--hud-color-primary),0.08)] text-[rgb(var(--hud-color-primary))] transition-all"
                            title="SMTP Email Portal"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                        </div>

                      </div>

                    </div>
                  </HUDPanel>
                </div>

                {/* Arc Reactor Central Core Graphic (1 col) */}
                <div className="lg:col-span-1">
                  <HUDPanel
                    title="ENERGY REGULATOR"
                    subtitle="CORE POWER INDEX"
                    status="STABLE"
                    telemetryCode="CORE-REACT-MK85"
                    className="h-full flex items-center justify-center py-8"
                  >
                    <ArcReactor />
                  </HUDPanel>
                </div>
              </section>

              {/* SECTION 2: CORE TECH SKILLS GRID (02_CORE) */}
              <SkillsGrid />

              {/* SECTION 3: FEATURED PROJECTS Showcase (03_VAULT) */}
              <ProjectGrid />

              {/* SECTION 4: EDUCATION & EXPERIENCE TIMELINE (04_TRACE) */}
              <Timeline />

              {/* SECTION 5: CONTACT FORM API TERMINAL (05_POST) */}
              <ContactForm />

            </main>

            {/* Bottom HUD Diagnostics Panel footer strip */}
            <footer className="w-full bg-[rgb(var(--hud-color-panel))] border-t border-[rgb(var(--hud-color-primary))] border-opacity-20 py-6 select-none font-mono text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40">
              <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span>STARK HUD CORE ENGINE SECURED v85.109 // DINESH RAJ VARMA © {new Date().getFullYear()}</span>
                </div>
                <div className="flex gap-4">
                  <span>LATENCY: 12ms</span>
                  <span>DATABASE: postgresql://django_db</span>
                  <span>SESSION: guest_user</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
