"use client";

import React from "react";
import {
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Nfc,
  Presentation,
  Smartphone,
} from "lucide-react";
import { RynexLogo } from "./RynexLogo";

const orbitNodes = [
  { label: "Websites", icon: Globe, angle: -90 },
  { label: "Mobile Apps", icon: Smartphone, angle: -45 },
  { label: "NFC Stands", icon: Nfc, angle: 0 },
  { label: "UI / UX Design", icon: Layers, angle: 45 },
  { label: "Video Editing", icon: Film, angle: 90 },
  { label: "Pitch Decks", icon: Presentation, angle: 135 },
  { label: "Digital Systems", icon: Cpu, angle: 180 },
  { label: "Custom Code", icon: Code2, angle: 225 },
];

export function OrbitalEcosystem() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[335px] items-center justify-center sm:max-w-[460px]">
      {/* Dashed Orbital Ring */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full border border-dashed border-white/15 sm:inset-12"
      />
      <div
        aria-hidden="true"
        className="absolute inset-20 rounded-full border border-[#9061FF]/20 sm:inset-24"
      />

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute h-48 w-48 rounded-full bg-gradient-to-br from-[#9061FF]/25 to-[#398BFF]/20 blur-3xl"
      />

      {/* Dotted Spokes SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {orbitNodes.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const x2 = 200 + Math.cos(rad) * 144;
          const y2 = 200 + Math.sin(rad) * 144;
          return (
            <line
              key={node.label}
              x1="200"
              y1="200"
              x2={x2}
              y2={y2}
              stroke="rgba(160, 168, 184, 0.28)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
          );
        })}
      </svg>

      {/* Central RYNEX Hexagon Hub */}
      <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center text-center sm:h-36 sm:w-36">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute inset-0 h-full w-full drop-shadow-[0_0_28px_rgba(144,97,255,0.35)]"
        >
          <defs>
            <linearGradient id="hexBorder" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9061FF" />
              <stop offset="100%" stopColor="#398BFF" />
            </linearGradient>
          </defs>
          <polygon
            points="60,4 112,32 112,88 60,116 8,88 8,32"
            fill="#101522"
            stroke="url(#hexBorder)"
            strokeWidth="2"
          />
        </svg>
        <RynexLogo showWordmark={false} size="sm" className="relative" />
        <span className="relative mt-1 font-[family-name:var(--font-brand)] text-xs font-extrabold tracking-[0.18em] text-white sm:text-sm">
          RYNEX
        </span>
      </div>

      {/* 8 Orbiting Circular Capability Nodes (centered cleanly via inline translate) */}
      {orbitNodes.map((node) => {
        const Icon = node.icon;
        const rad = (node.angle * Math.PI) / 180;
        const radiusPct = 36;
        const left = 50 + Math.cos(rad) * radiusPct;
        const top = 50 + Math.sin(rad) * radiusPct;

        return (
          <div
            key={node.label}
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
            className="group absolute z-20 -ml-[31px] -mt-[31px] flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full border border-white/15 bg-[#080B14]/95 p-1 text-center shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-300 hover:scale-110 hover:border-[#9061FF] sm:-ml-[43px] sm:-mt-[43px] sm:h-[86px] sm:w-[86px] sm:p-1.5"
          >
            <Icon className="h-3.5 w-3.5 text-[#9061FF] transition-colors group-hover:text-[#398BFF] sm:h-4 sm:w-4" />
            <span className="mt-1 text-[8px] font-semibold leading-tight text-white/90 sm:text-[10px]">
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
