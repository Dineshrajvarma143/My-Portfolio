"use client";

import React, { useState } from "react";
import { portfolioData } from "../data/portfolio";
import HUDPanel from "./HUDPanel";
import { Cpu, Eye, Code, HardDrive, Terminal } from "lucide-react";

export default function SkillsGrid() {
  const { skills } = portfolioData;
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    level: number;
    status: string;
  } | null>(null);

  // Return icons based on category name
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "languages":
        return <Code className="w-4 h-4" />;
      case "frameworks":
        return <Cpu className="w-4 h-4 animate-pulse" />;
      case "databases":
        return <HardDrive className="w-4 h-4" />;
      case "tools & devops":
        return <Terminal className="w-4 h-4" />;
      default:
        return <Eye className="w-4 h-4" />;
    }
  };

  return (
    <section id="skills" className="w-full scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Skills telemetry details monitor (1 column wide on large, full on small) */}
        <div className="lg:col-span-1 space-y-6">
          <HUDPanel title="CORE MONITOR" subtitle="COEFFICIENT ENGINE" status="STABLE" telemetryCode="SKILL-MON-01">
            <div className="space-y-6 select-none">
              <p className="font-mono text-xs leading-relaxed text-[rgb(var(--hud-color-primary))] text-opacity-70 border-b border-[rgb(var(--hud-color-primary))] border-opacity-15 pb-4">
                SYSTEM DIAGNOSTIC REPORT: CANDIDATE POSSESSES ROBUST COMMAND OVER PYTHON BACKEND ECOSYSTEMS WITH EXTENSIVE EXPERIENCE DEPLOYING SECURE ENTERPRISE MIDDLEWARES.
              </p>

              {/* Holographic detail widget */}
              <div className="border border-[rgb(var(--hud-color-primary))] border-opacity-20 bg-[rgba(var(--hud-color-primary),0.02)] p-4 rounded-sm">
                <h4 className="font-hud text-xs font-bold text-[rgb(var(--hud-color-primary))] uppercase tracking-wider mb-3">
                  INTELLIGENCE TELEMETRY
                </h4>
                {hoveredSkill ? (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between border-b border-[rgb(var(--hud-color-primary))] border-opacity-10 pb-1.5">
                      <span className="opacity-50">NODE_IDENT:</span>
                      <span className="font-bold text-white uppercase">{hoveredSkill.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-[rgb(var(--hud-color-primary))] border-opacity-10 pb-1.5">
                      <span className="opacity-50">THREAD_LOAD:</span>
                      <span className="font-bold text-green-400">{hoveredSkill.level}% LOAD</span>
                    </div>
                    <div className="flex justify-between border-b border-[rgb(var(--hud-color-primary))] border-opacity-10 pb-1.5">
                      <span className="opacity-50">ACCURACY:</span>
                      <span className="font-bold text-[rgb(var(--hud-color-primary))]">OPTIMAL</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-50">STATUS:</span>
                      <span className={`font-bold ${hoveredSkill.status === "OPTIMAL" ? "text-cyan-400" : "text-amber-400"}`}>
                        ● {hoveredSkill.status}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="h-28 flex flex-col items-center justify-center text-center font-mono text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-45 uppercase tracking-widest border border-dashed border-[rgb(var(--hud-color-primary))] border-opacity-15 p-2">
                    <Cpu className="w-5 h-5 mb-2 animate-bounce opacity-40 text-[rgb(var(--hud-color-primary))]" />
                    <span>HOVER AN ENERGY NODE IN THE CORE MODULE TO INITIALIZE REALTIME SYSTEM DIAGNOSTICS</span>
                  </div>
                )}
              </div>

              {/* Competencies static strip */}
              <div className="space-y-2">
                <h4 className="font-hud text-[10px] font-bold text-[rgb(var(--hud-color-primary))] text-opacity-60 uppercase tracking-widest">
                  CORE COMPETENCY NODES
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {portfolioData.coreCompetencies.map((comp, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 border border-[rgb(var(--hud-color-primary))] border-opacity-20 bg-[rgba(var(--hud-color-primary),0.03)] font-mono text-[9px] text-[rgb(var(--hud-color-primary))] tracking-wider rounded-sm uppercase"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </HUDPanel>
        </div>

        {/* Right Side: Skill Grid segments (2 columns wide on large, full on small) */}
        <div className="lg:col-span-2 space-y-6">
          <HUDPanel title="CORE MODULE" subtitle="SKILLS MATRIX ENGINE" status="ONLINE" telemetryCode="SKILL-GRID-02">
            <div className="space-y-6">
              {skills.map((cat, idx) => (
                <div key={idx} className="space-y-3">
                  {/* Category Title */}
                  <div className="flex items-center gap-2 border-b border-[rgb(var(--hud-color-primary))] border-opacity-10 pb-1.5">
                    <span className="text-[rgb(var(--hud-color-primary))]">{getCategoryIcon(cat.category)}</span>
                    <h4 className="font-hud text-xs font-bold uppercase tracking-wider text-[rgb(var(--hud-color-primary))]">
                      {cat.category}
                    </h4>
                  </div>

                  {/* Skill Node Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        onMouseEnter={() =>
                          setHoveredSkill({
                            name: skill.name,
                            level: skill.level,
                            status: skill.status,
                          })
                        }
                        onMouseLeave={() => setHoveredSkill(null)}
                        className="border border-[rgb(var(--hud-color-primary))] border-opacity-20 hover:border-opacity-60 bg-[rgba(var(--hud-color-primary),0.02)] hover:bg-[rgba(var(--hud-color-primary),0.06)] p-3 rounded-sm transition-all duration-200 cursor-help"
                      >
                        <div className="flex justify-between items-center mb-2 font-mono text-xs font-medium">
                          <span className="text-white text-opacity-95">{skill.name}</span>
                          <span className="text-[rgb(var(--hud-color-primary))] text-opacity-70 text-[10px]">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Energy Calibration Power Bar */}
                        <div className="w-full h-1.5 bg-[rgba(var(--hud-color-primary),0.1)] rounded-full overflow-hidden flex">
                          <div
                            className="h-full bg-gradient-to-r from-[rgba(var(--hud-color-primary),0.6)] to-[rgb(var(--hud-color-primary))]"
                            style={{
                              width: `${skill.level}%`,
                              boxShadow: "0 0 6px rgba(var(--hud-color-primary), 0.5)",
                            }}
                          />
                        </div>

                        {/* Micro metadata footer */}
                        <div className="flex justify-between items-center text-[7.5px] font-mono text-[rgb(var(--hud-color-primary))] text-opacity-35 mt-2">
                          <span>CALIBRATION: ACTIVE</span>
                          <span className={skill.status === "OPTIMAL" ? "text-cyan-400 opacity-80" : "text-amber-400 opacity-80"}>
                            ● {skill.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </HUDPanel>
        </div>

      </div>
    </section>
  );
}
