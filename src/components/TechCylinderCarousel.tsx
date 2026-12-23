"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Nfc,
  Presentation,
  Smartphone,
} from "lucide-react";

const techPlatforms = [
  { name: "NEXT.JS", role: "Web Framework", icon: Globe },
  { name: "REACT", role: "UI Architecture", icon: Layers },
  { name: "TYPESCRIPT", role: "Type-Safe Systems", icon: Code2 },
  { name: "MOBILE APPS", role: "iOS & Android", icon: Smartphone },
  { name: "NFC & QR", role: "Smart Review Stands", icon: Nfc },
  { name: "CLOUD APIS", role: "Scalable Backends", icon: Cpu },
  { name: "VIDEO & MOTION", role: "Brand Storytelling", icon: Film },
  { name: "PITCH DECKS", role: "Presentation Design", icon: Presentation },
];

export function TechCylinderCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = techPlatforms.length;

  const rotatePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const rotateNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#080B14] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.26em] text-[#9061FF] uppercase">
            TECHNOLOGY &amp; CAPABILITIES
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built On Modern Stacks You Trust.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
            Every website, custom application, and smart NFC solution is
            engineered with fast, reliable technology built to scale.
          </p>
        </motion.div>

        {/* 3D Perspective Curved Carousel Stage */}
        <div className="relative mt-14 flex flex-col items-center">
          <div className="relative flex h-56 w-full max-w-4xl items-center justify-center overflow-hidden [perspective:1100px]">
            {techPlatforms.map((item, index) => {
              const Icon = item.icon;
              // Shortest circular offset in [-total/2, total/2]
              let offset = index - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const absOffset = Math.abs(offset);
              const visible = absOffset <= 3;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Select ${item.name}`}
                  style={{
                    transform: `translateX(${offset * 155}px) translateZ(${-absOffset * 90}px) rotateY(${offset * -18}deg) scale(${1 - absOffset * 0.1})`,
                    opacity: visible ? Math.max(0.25, 1 - absOffset * 0.25) : 0,
                    zIndex: 10 - absOffset,
                    pointerEvents: visible ? "auto" : "none",
                  }}
                  className={`absolute flex h-44 w-36 flex-col items-center justify-center rounded-2xl border p-4 transition-all duration-500 ease-out sm:h-48 sm:w-40 ${
                    offset === 0
                      ? "border-[#9061FF]/70 bg-[#141B30] shadow-[0_0_40px_rgba(144,97,255,0.28)]"
                      : "border-white/10 bg-[#101522]/90 hover:border-white/25"
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#080B14] text-white">
                    <Icon
                      className={`h-6 w-6 ${
                        offset === 0 ? "text-[#9061FF]" : "text-[#398BFF]"
                      }`}
                    />
                  </div>
                  <span className="mt-4 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] text-white">
                    {item.name}
                  </span>
                  <span className="mt-1 text-[11px] text-[#A0A8B8]">
                    {item.role}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Rotate Controls */}
          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Rotate carousel left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#101522] text-[#A0A8B8] transition-colors hover:border-[#9061FF] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-[#A0A8B8] uppercase">
              Click or Rotate
            </span>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Rotate carousel right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#101522] text-[#A0A8B8] transition-colors hover:border-[#9061FF] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
