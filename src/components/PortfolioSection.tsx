"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  X,
} from "lucide-react";
import { PortfolioProject, siteConfig } from "@/config/site";

interface PortfolioSectionProps {
  onDiscussProject: (projectName: string) => void;
}

export function PortfolioSection({ onDiscussProject }: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const handleRequestSimilar = (project: PortfolioProject) => {
    setSelectedProject(null);
    onDiscussProject(project.name);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="work"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#080B14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#398BFF] uppercase">
            OUR WORK
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Turning Ideas Into Reality.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
            Selected digital platforms, NFC review stands, and bespoke websites
            built for growing businesses.
          </p>
        </motion.div>

        {/* Clean 2x2 Showcase Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {siteConfig.portfolio.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101522] transition-all duration-300 hover:-translate-y-1 hover:border-[#398BFF]/55 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B14]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 95vw, 580px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101522] via-transparent to-black/20" />
                <div className="absolute left-4 top-4">
                  <span className="rounded-full border border-white/15 bg-[#080B14]/85 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-[family-name:var(--font-space)] text-xl font-semibold text-white sm:text-2xl">
                      {project.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[#398BFF]"
                    >
                      <span>View Project</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[#398BFF] focus:outline-none focus-visible:underline"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  )}

                  {project.isPlaceholderPreview && (
                    <span className="text-[11px] text-[#A0A8B8]/70">
                      Preview Placeholder
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#101522] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080B14]/85 text-white backdrop-blur-md transition-colors hover:border-[#9061FF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#080B14]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  fill
                  sizes="(max-width: 768px) 95vw, 672px"
                  className="object-cover"
                />
              </div>

              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#9061FF]/35 bg-[#9061FF]/15 px-3 py-1 text-xs font-medium text-[#c4adff]">
                    {selectedProject.category}
                  </span>
                  {selectedProject.isPlaceholderPreview && (
                    <span className="rounded-full border border-white/10 bg-[#080B14] px-3 py-1 text-xs text-[#A0A8B8]">
                      Replaceable Preview Asset
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-[family-name:var(--font-space)] text-2xl font-bold text-white"
                >
                  {selectedProject.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                    Solution Scope
                  </p>
                  {selectedProject.scope.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#A0A8B8]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#398BFF]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A0A8B8] transition-colors hover:text-white"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(selectedProject)}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#9061FF] to-[#398BFF] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase"
                  >
                    <span>Build a Similar Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
