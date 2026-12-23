"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, ShieldCheck, Target } from "lucide-react";
import { siteConfig } from "@/config/site";

const iconMap = {
  layers: Layers,
  cpu: Cpu,
  target: Target,
  shield: ShieldCheck,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-rynex"
      className="relative scroll-mt-20 border-t border-white/5 bg-[#101522]/65 pb-24 pt-6 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#9061FF] uppercase">
            WHY CHOOSE RYNEX
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Businesses Choose RYNEX.
          </h2>
        </motion.div>

        {/* 4 Rounded Elevated Cards with Circular Icon Badges (reference pattern) */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyChoose.map((feature, index) => {
            const Icon = iconMap[feature.iconName];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-[#080B14] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#9061FF]/55 hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101522] text-[#9061FF] transition-colors group-hover:border-[#9061FF]/50 group-hover:text-[#398BFF]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-space)] text-lg font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A0A8B8]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
