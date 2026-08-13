"use client";

import React, { useState } from "react";
import { portfolioData, Experience } from "../data/portfolio";
import HUDPanel from "./HUDPanel";
import { Calendar, Briefcase, Award, GraduationCap, ShieldAlert } from "lucide-react";

export default function Timeline() {
  const { experience, education, certifications } = portfolioData;
  const [selectedNode, setSelectedNode] = useState<string | null>("exp-1");

  return (
    <section id="timeline" className="w-full scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Career Circuit Pipeline Trace */}
        <div className="lg:col-span-2 space-y-6">
          <HUDPanel title="CAREER TRACE MODULE" subtitle="SYSTEM HISTORY LOG" status="SYNCED" telemetryCode="TRACE-LOG-23">
            <div className="relative pl-6 md:pl-8 space-y-12 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-[rgba(var(--hud-color-primary),0.15)] font-mono select-none">
              
              {/* Experiences loop */}
              {experience.map((exp) => {
                const isSelected = selectedNode === exp.id;
                return (
                  <div
                    key={exp.id}
                    onClick={() => setSelectedNode(exp.id)}
                    className="relative cursor-pointer group"
                  >
                    {/* Glowing circular node connector */}
                    <div
                      className={`absolute -left-10 md:-left-12 top-1.5 w-5 h-5 rounded-full border-2 bg-[#050608] z-10 transition-all duration-300 flex items-center justify-center ${
                        isSelected
                          ? "border-[rgb(var(--hud-color-primary))] shadow-[0_0_10px_rgba(var(--hud-color-primary),0.6)]"
                          : "border-gray-700 group-hover:border-[rgb(var(--hud-color-primary))] group-hover:border-opacity-60"
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isSelected ? "bg-[rgb(var(--hud-color-primary))] animate-ping" : "bg-gray-700 group-hover:bg-[rgb(var(--hud-color-primary))]"
                        }`}
                      />
                    </div>

                    {/* Node contents wrapper */}
                    <div
                      className={`border p-4 rounded-sm transition-all duration-300 ${
                        isSelected
                          ? "border-[rgb(var(--hud-color-primary))] border-opacity-40 bg-[rgba(var(--hud-color-primary),0.04)]"
                          : "border-[rgb(var(--hud-color-primary))] border-opacity-10 bg-[rgba(var(--hud-color-primary),0.01)] hover:border-opacity-35"
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[rgb(var(--hud-color-primary))] border-opacity-15 pb-2 mb-3">
                        <div>
                          <span className="text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest block">
                            WORK EXPERIENCE
                          </span>
                          <h4 className="font-hud text-sm font-bold text-white uppercase tracking-wider mt-0.5">
                            {exp.role} @ <span className="text-[rgb(var(--hud-color-primary))]">{exp.company}</span>
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-70 bg-[rgba(var(--hud-color-primary),0.05)] border border-[rgb(var(--hud-color-primary))] border-opacity-15 px-2 py-0.5 rounded-sm w-fit">
                          <Calendar className="w-3 h-3 text-[rgb(var(--hud-color-primary))]" />
                          <span className="uppercase">{exp.period}</span>
                        </div>
                      </div>

                      {/* Display bullet points if selected */}
                      {isSelected ? (
                        <div className="space-y-2 mt-3">
                          <div className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest border-b border-[rgb(var(--hud-color-primary))] border-opacity-10 pb-1 flex justify-between">
                            <span>TRACE DIAGNOSTICS: FULL</span>
                            <span>STATUS: STABLE</span>
                          </div>
                          <ul className="space-y-2 text-xs text-[rgb(var(--hud-color-primary))] text-opacity-80 list-none pl-1">
                            {exp.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex gap-2 items-start leading-relaxed">
                                <span className="text-[rgb(var(--hud-color-primary))] opacity-50 font-bold">►</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest flex items-center justify-between pointer-events-none mt-2">
                          <span>[ CLICK NODE TO CALIBRATE DIAGNOSTIC STREAM ]</span>
                          <span>THREAD_SLEEP</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Education section inside pipeline */}
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Circular node connector */}
                  <div className="absolute -left-10 md:-left-12 top-1.5 w-5 h-5 rounded-full border-2 border-gray-700 bg-[#050608] z-10 transition-all flex items-center justify-center group-hover:border-[rgb(var(--hud-color-primary))] group-hover:border-opacity-50">
                    <GraduationCap className="w-3 h-3 text-gray-500 group-hover:text-[rgb(var(--hud-color-primary))] transition-colors" />
                  </div>

                  <div className="border border-[rgb(var(--hud-color-primary))] border-opacity-10 bg-[rgba(var(--hud-color-primary),0.01)] hover:border-opacity-35 p-4 rounded-sm transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[rgb(var(--hud-color-primary))] border-opacity-15 pb-2 mb-3">
                      <div>
                        <span className="text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest block">
                          EDUCATION CREDENTIALS
                        </span>
                        <h4 className="font-hud text-sm font-bold text-white uppercase tracking-wider mt-0.5">
                          {edu.degree}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-70 bg-[rgba(var(--hud-color-primary),0.05)] border border-[rgb(var(--hud-color-primary))] border-opacity-15 px-2 py-0.5 rounded-sm w-fit">
                        <Calendar className="w-3 h-3 text-[rgb(var(--hud-color-primary))]" />
                        <span>GRAD_YEAR: {edu.year}</span>
                      </div>
                    </div>

                    <div className="font-mono text-xs text-[rgb(var(--hud-color-primary))] text-opacity-80 leading-relaxed space-y-1">
                      <div>INSTITUTION: {edu.institution}</div>
                      <div>CALIBRATED_SCORE: <span className="text-green-400 font-bold">{edu.score}</span></div>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </HUDPanel>
        </div>

        {/* Right Side: Key Achievements & Certifications telemetry */}
        <div className="space-y-6">
          
          {/* Achievements Metrics Panel */}
          <HUDPanel title="TELEMETRY READOUT" subtitle="ACHIEVEMENT RATIO" status="ONLINE" telemetryCode="TELE-READ-55">
            {selectedNode === "exp-1" ? (
              <div className="space-y-5 font-mono select-none">
                <div className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest border-b border-[rgb(var(--hud-color-primary))] border-opacity-15 pb-2">
                  TARGET: IMCS GROUP METRICS
                </div>
                <div className="space-y-4">
                  {experience[0].metrics.map((m, idx) => (
                    <div key={idx} className="border border-[rgb(var(--hud-color-primary))] border-opacity-15 bg-[rgba(var(--hud-color-primary),0.02)] p-3 rounded-sm">
                      <div className="flex justify-between items-end">
                        <span className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest">
                          {m.label}
                        </span>
                        <span className="text-base font-bold text-green-400 hud-glow-text">
                          {m.value}
                        </span>
                      </div>
                      <div className="w-full bg-[rgba(var(--hud-color-primary),0.1)] h-1 mt-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[rgb(var(--hud-color-primary))] h-full"
                          style={{ width: idx === 0 ? "76%" : idx === 1 ? "85%" : "100%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-48 flex flex-col items-center justify-center text-center font-mono text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest border border-dashed border-[rgb(var(--hud-color-primary))] border-opacity-15 p-2">
                <ShieldAlert className="w-5 h-5 mb-2 text-amber-500" />
                <span>SELECT AN EXPERIENCE NODE IN THE LOG TIMELINE TO VIEW ITS DETAILED SYSTEM METRICS</span>
              </div>
            )}
          </HUDPanel>

          {/* Certifications & Training widget */}
          <HUDPanel title="LICENSES & SECURE COTS" subtitle="COMPLIANCE INDEX" status="STABLE" telemetryCode="CERT-SEC-92">
            <div className="space-y-4 font-mono select-none">
              {certifications.map((cert, idx) => (
                <div key={idx} className="border border-[rgb(var(--hud-color-primary))] border-opacity-15 bg-[rgba(var(--hud-color-primary),0.02)] p-3 rounded-sm flex gap-3 items-start hover:border-opacity-35 transition-all">
                  <Award className="w-5 h-5 text-green-400 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="font-hud text-[11px] font-bold text-white uppercase tracking-wider">
                      JAVA FULL STACK DEVELOPMENT
                    </h5>
                    <p className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-65 uppercase tracking-wide mt-1">
                      PROVIDER: GTEC JainX Education, Yelahanka
                    </p>
                    <p className="text-[8px] text-green-400/80 font-bold uppercase tracking-widest mt-1.5 flex items-center gap-1">
                      <span>✓ VALIDATED_CERTIFICATE_OK</span>
                    </p>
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
