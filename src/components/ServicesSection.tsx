"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Nfc,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { ServiceItem, siteConfig } from "@/config/site";

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const iconMap = {
  globe: Globe,
  smartphone: Smartphone,
  nfc: Nfc,
  sparkles: Sparkles,
};

export function ServicesSection({
  onSelectServiceForContact,
}: ServicesSectionProps) {
  const [modalService, setModalService] = useState<ServiceItem | null>(null);

  const handleRequestService = (service: ServiceItem) => {
    setModalService(null);
    onSelectServiceForContact(service.title);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-[#101522]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Centered Header (matching reference "What We Do") */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#9061FF] uppercase">
            WHAT WE DO
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Solutions Designed to Make an Impact.
          </h2>
        </motion.div>

        {/* Clean Symmetrical 2x2 Dark Rounded Card Grid with Circular Icon Badges */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-7">
          {siteConfig.services.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080B14] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#9061FF]/55 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#101522] text-white transition-colors duration-300 group-hover:border-[#9061FF] group-hover:text-[#9061FF]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-7 font-[family-name:var(--font-space)] text-xl font-semibold text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setModalService(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[#398BFF] focus:outline-none focus-visible:underline"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {modalService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setModalService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-white/15 bg-[#101522] p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalService(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#A0A8B8] transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.2em] text-[#9061FF] uppercase">
                Service Overview
              </p>
              <h3
                id="service-modal-title"
                className="mt-2 font-[family-name:var(--font-space)] text-2xl font-bold text-white sm:text-3xl"
              >
                {modalService.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
                {modalService.description}
              </p>

              <div className="mt-6 space-y-3">
                <h4 className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                  Key Capabilities
                </h4>
                {modalService.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#A0A8B8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#398BFF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => setModalService(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A0A8B8] transition-colors hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestService(modalService)}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#9061FF] to-[#398BFF] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase"
                >
                  <span>Start a Project with This Service</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
