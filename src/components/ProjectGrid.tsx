"use client";

import React, { useState } from "react";
import { portfolioData, Project } from "../data/portfolio";
import HUDPanel from "./HUDPanel";
import { ExternalLink, Layers, Activity, Server, Cpu, CheckCircle } from "lucide-react";
import { Github } from "./SocialIcons";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectGrid() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<'all' | 'backend' | 'fullstack' | 'robotics'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  // Return project category icon for HUD styling
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "backend":
        return <Server className="w-4 h-4 text-cyan-400" />;
      case "fullstack":
        return <Layers className="w-4 h-4 text-blue-400" />;
      case "robotics":
        return <Cpu className="w-4 h-4 text-amber-500" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  // Get project flow description based on project id
  const getProjectArchitectureFlow = (id: string) => {
    switch (id) {
      case "proj-1":
        return [
          "Client Request -> DRF API Endpoint -> Token Auth Middleware",
          "Token Auth -> RBAC Permission Checker (Guest vs Admin)",
          "Permission Granted -> Document Signing workflow -> PostgreSQL DB Commit",
          "Audit Logger Middleware -> System Registry -> Logs Verified"
        ];
      case "proj-2":
        return [
          "User Registration -> OTP Code Request -> API OTP Generator",
          "OTP Delivery System -> Client Verification -> JWT Session Issued",
          "Authorized Session -> full CRUD REST APIs -> MySQL DB Transactions",
          "Responsive Interface client rendering -> API response cached"
        ];
      case "proj-3":
        return [
          "Optical Sensors -> Live Crop Monitoring -> Plant Health Analysis",
          "System Threshold -> Sensor Data Broadcast -> Automation Controller",
          "Controller Logic -> Automated Relays -> Pesticide Spraying Triggered",
          "Efficiency Telemetry Log -> Embedded System Storage Update"
        ];
      default:
        return [];
    }
  };

  return (
    <section id="projects" className="w-full scroll-mt-20">
      
      {/* HUD Panel for Project Vault */}
      <HUDPanel title="DATABASE VAULT" subtitle="FEATURED PROJECTS INDEX" status="ONLINE" telemetryCode="PROJ-VAULT-88">
        
        {/* Vault Navigation Filters */}
        <div className="flex items-center flex-wrap gap-2 mb-8 border-b border-[rgb(var(--hud-color-primary))] border-opacity-10 pb-4 select-none font-mono">
          <span className="text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest mr-2">
            FILTER SECTOR:
          </span>
          {[
            { id: 'all', label: '[ ALL_SECTORS ]' },
            { id: 'backend', label: '[ BACKEND_REST_API ]' },
            { id: 'fullstack', label: '[ FULLSTACK_APPS ]' },
            { id: 'robotics', label: '[ ROBOTICS_ECE ]' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`px-3 py-1 text-[10px] font-semibold tracking-wider transition-all duration-300 uppercase rounded-sm border ${
                filter === item.id
                  ? "bg-[rgba(var(--hud-color-primary),0.12)] border-[rgb(var(--hud-color-primary))] text-[rgb(var(--hud-color-primary))] hud-glow-text"
                  : "border-transparent text-[rgb(var(--hud-color-primary))] text-opacity-65 hover:text-opacity-100 hover:bg-[rgba(var(--hud-color-primary),0.03)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Project Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="border border-[rgb(var(--hud-color-primary))] border-opacity-20 bg-[rgba(var(--hud-color-primary),0.02)] p-4 rounded-sm flex flex-col justify-between group hover:border-opacity-60 hover:bg-[rgba(var(--hud-color-primary),0.04)] transition-all duration-300 relative"
              >
                {/* Decorative visual markers */}
                <div className="absolute top-2 right-2 text-[8px] font-mono text-[rgb(var(--hud-color-primary))] text-opacity-40 flex items-center gap-1">
                  {getCategoryIcon(project.category)}
                  <span className="uppercase">{project.category}</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-hud text-sm font-bold text-white uppercase tracking-wider group-hover:text-[rgb(var(--hud-color-primary))] transition-colors select-none">
                      {project.title}
                    </h4>
                    <p className="font-mono text-[8px] text-[rgb(var(--hud-color-primary))] text-opacity-40 mt-1 uppercase tracking-widest select-none">
                      SYS_ID: {project.id} // CALIBRATED
                    </p>
                  </div>

                  <p className="text-xs text-[rgb(var(--hud-color-primary))] text-opacity-75 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Core Key Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 border-y border-[rgb(var(--hud-color-primary))] border-opacity-15 py-3 font-mono">
                    {project.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="text-center">
                        <div className="text-[10px] font-bold text-green-400">{metric.value}</div>
                        <div className="text-[7.5px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-wider mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack badging */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.tech.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-1.5 py-0.5 border border-[rgb(var(--hud-color-primary))] border-opacity-15 bg-[rgba(var(--hud-color-primary),0.02)] text-[8px] font-mono text-[rgb(var(--hud-color-primary))] rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[8px] font-mono text-[rgb(var(--hud-color-primary))] text-opacity-40">
                        +{project.tech.length - 4} MORE
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer buttons / links */}
                <div className="flex justify-between items-center mt-6 pt-3 border-t border-[rgb(var(--hud-color-primary))] border-opacity-10">
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 border border-[rgb(var(--hud-color-primary))] border-opacity-25 hover:border-opacity-70 rounded-sm hover:bg-[rgba(var(--hud-color-primary),0.08)] transition-all text-[rgb(var(--hud-color-primary))]"
                        title="Repository link"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 border border-[rgb(var(--hud-color-primary))] border-opacity-25 hover:border-opacity-70 rounded-sm hover:bg-[rgba(var(--hud-color-primary),0.08)] transition-all text-[rgb(var(--hud-color-primary))]"
                        title="Live demo link"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-3 py-1 border border-[rgb(var(--hud-color-primary))] border-opacity-35 hover:border-opacity-80 bg-[rgba(var(--hud-color-primary),0.04)] font-hud tracking-wider text-[9px] text-[rgb(var(--hud-color-primary))] uppercase rounded-sm cursor-pointer transition-all duration-300 hover:text-white"
                  >
                    DIAGNOSTIC_TRACE
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </HUDPanel>

      {/* Holographic Diagnostic Detail Drawer Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex justify-end font-mono select-none">
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#000000] backdrop-blur-sm cursor-pointer"
            />

            {/* Diagnostic Drawer Body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="relative w-full max-w-lg h-full bg-[#050608] border-l border-[rgb(var(--hud-color-primary))] border-opacity-30 p-6 flex flex-col justify-between overflow-y-auto scanline"
              style={{
                boxShadow: "-10px 0 30px rgba(var(--hud-color-primary), 0.05)",
              }}
            >
              {/* Top border stats and decorations */}
              <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-[rgb(var(--hud-color-primary))] to-transparent"></div>
              
              <div className="space-y-6">
                {/* Header Details */}
                <div className="flex justify-between items-start border-b border-[rgb(var(--hud-color-primary))] border-opacity-20 pb-4">
                  <div>
                    <h3 className="font-hud text-base font-black text-[rgb(var(--hud-color-primary))] tracking-wider uppercase leading-none">
                      {selectedProject.title}
                    </h3>
                    <p className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-45 mt-1.5 uppercase tracking-widest">
                      CORE DIAGNOSTIC TRACE // {selectedProject.id}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-2 py-0.5 border border-red-500/40 hover:border-red-500 bg-red-500/10 hover:bg-red-500/25 text-red-500 rounded-sm text-[10px] uppercase font-bold cursor-pointer transition-all duration-200"
                  >
                    [ ESC ]
                  </button>
                </div>

                {/* Section 1: Project Metadata Metrics */}
                <div className="grid grid-cols-3 gap-3 border border-[rgb(var(--hud-color-primary))] border-opacity-15 bg-[rgba(var(--hud-color-primary),0.02)] p-4 rounded-sm">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <span className="block text-sm font-bold text-green-400">{m.value}</span>
                      <span className="block text-[8px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest mt-0.5">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Section 2: Technical Highlights (Bullets) */}
                <div className="space-y-3">
                  <h4 className="font-hud text-xs font-bold text-[rgb(var(--hud-color-primary))] uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                    <span>SOLVED CHALLENGES & KEY DELIVERABLES</span>
                  </h4>
                  <ul className="space-y-2.5 text-xs text-[rgb(var(--hud-color-primary))] text-opacity-75 list-none pl-1">
                    {selectedProject.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-relaxed">
                        <span className="text-[rgb(var(--hud-color-primary))] opacity-60">►</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Section 3: Architecture Data pipeline flow */}
                <div className="space-y-3">
                  <h4 className="font-hud text-xs font-bold text-[rgb(var(--hud-color-primary))] uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" />
                    <span>HOLOGRAPHIC DATA FLOW MODEL</span>
                  </h4>
                  <div className="border border-[rgb(var(--hud-color-primary))] border-opacity-20 bg-[rgba(var(--hud-color-primary),0.02)] p-4 rounded-sm space-y-3">
                    {getProjectArchitectureFlow(selectedProject.id).map((step, idx) => (
                      <div key={idx} className="flex flex-col gap-1 text-[10px]">
                        <div className="flex justify-between text-[8px] text-[rgb(var(--hud-color-primary))] text-opacity-40">
                          <span>STAGE_{idx + 1}</span>
                          <span>ACTIVE</span>
                        </div>
                        <div className="p-2 bg-black border border-[rgb(var(--hud-color-primary))] border-opacity-10 text-[rgb(var(--hud-color-primary))] text-opacity-90 font-mono rounded-sm leading-snug break-all">
                          {step}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 4: Technologies utilized */}
                <div className="space-y-3">
                  <h4 className="font-hud text-xs font-bold text-[rgb(var(--hud-color-primary))] uppercase tracking-wider">
                    INTEGRATED SYSTEM STACK
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 border border-[rgb(var(--hud-color-primary))] border-opacity-25 bg-[rgba(var(--hud-color-primary),0.04)] text-[10px] text-[rgb(var(--hud-color-primary))] rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Drawer footer controls */}
              <div className="mt-8 pt-4 border-t border-[rgb(var(--hud-color-primary))] border-opacity-20 flex gap-4 text-[10px] text-[rgb(var(--hud-color-primary))] text-opacity-50">
                <span className="animate-pulse">● FLOW_OK</span>
                <span>GRID: ACTIVE</span>
                <span className="ml-auto">MD.MK-85</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </section>
  );
}
