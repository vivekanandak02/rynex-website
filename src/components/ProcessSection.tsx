"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#101522]/45 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#9061FF] uppercase">
            OUR PROCESS
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            From Concept to Launch.
          </h2>
        </motion.div>

        {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-7 right-7 top-6 hidden h-px bg-gradient-to-r from-[#9061FF]/60 via-[#398BFF]/60 to-[#9061FF]/20 lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-[#9061FF]/60 via-[#398BFF]/50 to-transparent lg:hidden"
          />

          <ol className="grid gap-6 lg:grid-cols-5 lg:gap-5">
            {siteConfig.process.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex items-start gap-5 lg:flex-col lg:gap-6"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#9061FF]/60 bg-[#080B14] font-[family-name:var(--font-mono)] text-xs font-bold text-white shadow-[0_0_20px_rgba(144,97,255,0.25)]">
                  <span className="rynex-gradient-text">{step.number}</span>
                </div>

                <div className="w-full flex-1 rounded-2xl border border-white/10 bg-[#080B14] p-6 transition-colors hover:border-[#9061FF]/45">
                  <h3 className="font-[family-name:var(--font-space)] text-lg font-semibold text-white">
                    {step.number} – {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A8B8]">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
