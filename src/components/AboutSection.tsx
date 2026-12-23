"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { OrbitalEcosystem } from "./OrbitalEcosystem";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#101522]/65 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Orbiting Capability Hexagon Wheel (reference pattern) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <OrbitalEcosystem />
        </motion.div>

        {/* Right: Narrative + Start A Project CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#398BFF] uppercase">
            ABOUT RYNEX
          </p>

          <h2 className="mt-4 font-[family-name:var(--font-space)] text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Technology Meets{" "}
            <span className="rynex-gradient-text">Creativity.</span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#A0A8B8] sm:text-lg">
            RYNEX is a digital solutions company focused on helping businesses
            grow through technology, creativity and innovation. We create
            meaningful digital experiences that simplify business operations and
            connect brands with their customers.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#9061FF] to-[#398BFF] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_8px_24px_rgba(144,97,255,0.3)] transition-all hover:brightness-110"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A0A8B8] transition-colors hover:text-white"
            >
              <span>See Our Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
