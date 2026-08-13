"use client";

import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

export default function ArcReactor() {
  const [corePower, setCorePower] = useState(100);
  const [isCharging, setIsCharging] = useState(false);
  const controls = useAnimation();

  // Slow decay of core power down to 100 if boosted, or random micro fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setCorePower((prev) => {
        if (prev > 100) return prev - 1;
        // Small fluctuation around 100
        return 98 + Math.floor(Math.random() * 5);
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleReactorClick = () => {
    setIsCharging(true);
    setCorePower((prev) => Math.min(prev + 15, 200));
    
    // Quick flash animation on click
    controls.start({
      scale: [1, 1.05, 1],
      opacity: [1, 0.8, 1],
      transition: { duration: 0.3 }
    });

    setTimeout(() => {
      setIsCharging(false);
    }, 300);
  };

  // Determine rotation speed multiplier based on current core power
  const speedClass = corePower > 150 ? "animate-spin" : "animate-[spin_20s_linear_infinite]";
  const innerSpeedClass = corePower > 150 ? "animate-spin" : "animate-[spin-reverse_15s_linear_infinite]";

  return (
    <div className="flex flex-col items-center justify-center select-none">
      <motion.div
        animate={controls}
        onClick={handleReactorClick}
        className="relative w-64 h-64 md:w-80 md:h-80 cursor-pointer flex items-center justify-center group"
      >
        {/* Outer Glow Halo */}
        <div 
          className="absolute inset-0 rounded-full transition-all duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle, rgba(var(--hud-color-primary), 0.15) 0%, transparent 70%)`,
            transform: `scale(${corePower / 100})`,
            boxShadow: `0 0 ${40 * (corePower / 100)}px rgba(var(--hud-color-primary), ${0.1 * (corePower / 100)})`,
          }}
        />

        {/* Dynamic Telemetry Circle Text (HUD styling) */}
        <div className="absolute w-full h-full animate-[spin_40s_linear_infinite] pointer-events-none opacity-40">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <path
              id="arc-text-path"
              d="M 100, 100 m -85, 0 a 85,85 0 1,1 170,0 a 85,85 0 1,1 -170,0"
              fill="transparent"
            />
            <text className="font-mono text-[7px] fill-[rgb(var(--hud-color-primary))] tracking-[2.5px] uppercase">
              <textPath href="#arc-text-path" startOffset="0%">
                STARK INDUSTRIES • ARC REACTOR MK-LXXXV • INTEGRATED ENERGY FLOW •
              </textPath>
            </text>
          </svg>
        </div>

        {/* Concentric Circle SVG */}
        <svg
          viewBox="0 0 200 200"
          className="w-[90%] h-[90%] glow-svg transition-all duration-300"
          style={{
            transform: `scale(${isCharging ? 1.02 : 1})`,
          }}
        >
          {/* Main Outer Shield Ring */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="transparent"
            stroke="rgba(var(--hud-color-primary), 0.15)"
            strokeWidth="1.5"
          />

          {/* Outer Rotating Segmented Ring */}
          <g className={speedClass} style={{ transformOrigin: "100px 100px" }}>
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="transparent"
              stroke="rgba(var(--hud-color-primary), 0.4)"
              strokeWidth="2.5"
              strokeDasharray="12 8 4 8 20 10"
            />
            {/* Corner crosshairs */}
            <line x1="100" y1="15" x2="100" y2="25" stroke="rgba(var(--hud-color-primary), 0.7)" strokeWidth="1" />
            <line x1="100" y1="175" x2="100" y2="185" stroke="rgba(var(--hud-color-primary), 0.7)" strokeWidth="1" />
            <line x1="15" y1="100" x2="25" y2="100" stroke="rgba(var(--hud-color-primary), 0.7)" strokeWidth="1" />
            <line x1="175" y1="100" x2="185" y2="100" stroke="rgba(var(--hud-color-primary), 0.7)" strokeWidth="1" />
          </g>

          {/* Middle Copper Ring Ring (Double layered) */}
          <circle
            cx="100"
            cy="100"
            r="64"
            fill="transparent"
            stroke="rgba(var(--hud-color-primary), 0.1)"
            strokeWidth="4"
          />
          <circle
            cx="100"
            cy="100"
            r="60"
            fill="transparent"
            stroke="rgba(var(--hud-color-primary), 0.3)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Inner Rotating Ring with Segments */}
          <g className={innerSpeedClass} style={{ transformOrigin: "100px 100px" }}>
            {/* 10 Copper Coil Segments around the core */}
            {Array.from({ length: 10 }).map((_, index) => {
              const angle = (index * 36 * Math.PI) / 180;
              const x1 = 100 + 44 * Math.cos(angle);
              const y1 = 100 + 44 * Math.sin(angle);
              const x2 = 100 + 56 * Math.cos(angle);
              const y2 = 100 + 56 * Math.sin(angle);
              return (
                <g key={index}>
                  {/* Outer coil block */}
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={`rgba(var(--hud-color-primary), ${corePower > 150 ? 0.9 : 0.6})`}
                    strokeWidth="3.5"
                  />
                  {/* Small inner wrap detail */}
                  <line
                    x1={x1 + 1}
                    y1={y1 + 1}
                    x2={x2 - 1}
                    y2={y2 - 1}
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
          </g>

          {/* Core Reactor Chamber (Inner Rings) */}
          <circle
            cx="100"
            cy="100"
            r="38"
            fill="transparent"
            stroke="rgba(var(--hud-color-primary), 0.2)"
            strokeWidth="1.5"
          />
          <circle
            cx="100"
            cy="100"
            r="34"
            fill="transparent"
            stroke="rgba(var(--hud-color-primary), 0.5)"
            strokeWidth="1"
            strokeDasharray="18 4"
          />

          {/* Center Light Core Element */}
          <circle
            cx="100"
            cy="100"
            r="24"
            fill="rgba(var(--hud-color-primary), 0.05)"
            stroke="rgba(var(--hud-color-primary), 0.6)"
            strokeWidth="1.5"
          />

          {/* Glowing central core triangle */}
          <polygon
            points="100,82 116,110 84,110"
            fill={`rgba(var(--hud-color-primary), ${corePower > 150 ? 0.95 : 0.7})`}
            className="transition-all duration-300"
          />
          
          {/* Internal core bright point */}
          <circle
            cx="100"
            cy="101"
            r="8"
            fill="#ffffff"
            className="transition-all duration-300"
            style={{
              filter: "blur(2px)",
              opacity: corePower > 150 ? 0.95 : 0.7,
            }}
          />
        </svg>

        {/* Small floating specs HUD marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-center select-none pointer-events-none mt-16 text-[rgb(var(--hud-color-primary))] text-opacity-70 group-hover:text-opacity-100 transition-opacity">
          <span className="block text-xs font-hud tracking-widest text-white">
            {corePower}%
          </span>
          <span className="text-[7px] opacity-60 uppercase tracking-widest block mt-0.5">
            {corePower > 150 ? "SYSTEM BOOSTER ACTIVE" : "STABLE LOAD"}
          </span>
        </div>
      </motion.div>
      <p className="font-mono text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest mt-2 pointer-events-none text-center">
        [ CLICK REACTOR TO DISCHARGE ENERGY VOLT ]
      </p>
    </div>
  );
}
