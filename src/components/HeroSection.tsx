"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Globe, Layers, Smartphone, Sparkles } from "lucide-react";
import { HeroConstellationCanvas } from "./HeroConstellationCanvas";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080B14] pt-28 pb-10"
    >
      {/* Full-bleed Constellation Node-Mesh Canvas */}
      <HeroConstellationCanvas />

      {/* Subtle Ambient Glows & Faint Wireframe Floating Icons (like reference hero) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[460px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#9061FF]/14 via-[#6C78FF]/10 to-[#398BFF]/14 blur-[150px]" />

        <Sparkles className="absolute right-[18%] top-[20%] h-7 w-7 text-white/[0.07]" />
        <Globe className="absolute bottom-[24%] left-[18%] h-8 w-8 text-white/[0.06]" />
        <Code2 className="absolute left-[12%] top-[28%] h-7 w-7 text-white/[0.06]" />
        <Smartphone className="absolute bottom-[28%] right-[14%] h-7 w-7 text-white/[0.06]" />
        <Layers className="absolute right-[26%] bottom-[18%] h-6 w-6 text-white/[0.05]" />
      </div>

      {/* Centered High-Authority Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center px-6 text-center"
      >
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101522]/85 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.24em] text-[#A0A8B8] uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9061FF]" />
          DIGITAL INNOVATION &amp; TECHNOLOGY
        </span>

        <h1 className="font-[family-name:var(--font-space)] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-[64px]">
          <span className="rynex-gradient-text block">
            We Build Digital Experiences
          </span>
          <span className="mt-1 block text-white">
            That Move Businesses Forward.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#A0A8B8] sm:text-lg">
          From{" "}
          <span className="font-medium text-white">powerful websites</span> and{" "}
          <span className="font-medium text-[#c8b6ff]">custom applications</span>{" "}
          to{" "}
          <span className="font-medium text-[#7ab6ff]">
            smart NFC &amp; digital solutions
          </span>
          , we help businesses transform their ideas into reality.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#services"
            className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#9061FF] to-[#398BFF] px-8 py-4 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_12px_36px_rgba(144,97,255,0.32)] transition-all duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#101522]/75 px-8 py-4 text-xs font-bold tracking-[0.14em] text-white uppercase backdrop-blur-md transition-colors duration-200 hover:border-[#9061FF]/60 hover:bg-[#101522] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9061FF]"
          >
            <span>Start a Project</span>
          </a>
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mt-8 flex justify-center">
        <a
          href="#about"
          className="group inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-[#A0A8B8] uppercase transition-colors hover:text-white"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101522]/80 transition-colors group-hover:border-[#9061FF]"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#9061FF]" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
