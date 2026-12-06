"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ScreenGallery } from "./ScreenGallery";
import { ProjectShowcase } from "./ProjectShowcase";

const EASE = [0.16, 1, 0.3, 1] as const;

interface ProjectChapterProps {
  project: ProjectItem;
  onOpenDossier: () => void;
}

export function ProjectChapter({ project, onOpenDossier }: ProjectChapterProps) {
  const [activeStep, setActiveStep] = useState(0);
  // Proyek genap: cerita di kanan, langkah kerja di kiri — agar ritme antarproyek tidak monoton
  const mirror = Number(project.index) % 2 === 0;

  return (
    <section
      id={`project-${project.id}`}
      data-project-id={project.id}
      className="py-16 sm:py-24 border-t border-[var(--border)] scroll-mt-20 md:scroll-mt-4"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ================= JUDUL ================= */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.iconSrc}
              alt={`Logo ${project.name}`}
              className="h-14 w-14 sm:h-[76px] sm:w-[76px] shrink-0 object-contain drop-shadow-[0_12px_22px_rgba(18,18,16,0.14)]"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[var(--ink-muted)]">
                <span className="font-mono text-[12.5px] font-semibold text-[var(--orange)]">
                  {project.index}
                </span>
                <span aria-hidden className="h-3 w-px bg-[var(--border-strong)]" />
                <span>{project.category}</span>
                {project.version && (
                  <>
                    <span aria-hidden className="h-3 w-px bg-[var(--border-strong)]" />
                    <span className="font-mono text-[12px]">{project.version}</span>
                  </>
                )}
              </div>
              <h2
                title={project.fullName}
                className="font-condensed font-extrabold text-[2.55rem] sm:text-[3.6rem] tracking-[-0.045em] leading-[0.95] text-[var(--ink)] mt-1.5"
              >
                {project.name}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.links.map((link) =>
              link.kind === "primary" ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] pl-5 pr-4 py-2.5 text-[14px] font-semibold text-white transition-[background-color,translate,scale] duration-300 hover:bg-black hover:-translate-y-0.5 active:scale-95"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white pl-5 pr-4 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-[border-color,scale] duration-300 hover:border-[var(--ink)] active:scale-95"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )
            )}
          </div>
        </motion.header>

        {/* ================= GALERI TAMPILAN ================= */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mt-8 sm:mt-10"
        >
          <ScreenGallery project={project} />
        </motion.div>

        {/* ================= CERITA + CARA KERJA ================= */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
            className={`lg:col-span-5 ${mirror ? "lg:order-2" : ""}`}
          >
            <h3 className="font-condensed text-[1.75rem] sm:text-[2rem] font-bold tracking-[-0.035em] leading-[1.1] text-[var(--ink)]">
              {project.plainHeadline}
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--ink-muted)]">
              {project.plainStory}
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-5 border-t border-[var(--border)] pt-6">
              {project.quickFacts.map((fact, i) => (
                <motion.div
                  key={fact.value}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: EASE }}
                >
                  <dt className="font-condensed text-[17px] sm:text-[22px] font-extrabold tracking-[-0.025em] leading-tight whitespace-nowrap text-[var(--ink)]">
                    {fact.value}
                  </dt>
                  <dd className="mt-2.5 text-[14px] leading-snug text-[var(--ink-muted)]">
                    {fact.label}
                  </dd>
                </motion.div>
              ))}
            </dl>

            <button
              type="button"
              onClick={onOpenDossier}
              data-dossier
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-white pl-5 pr-2 py-2 text-[14px] font-semibold text-[var(--ink)] transition-[border-color,scale] duration-300 hover:border-[var(--ink)] active:scale-[0.97] cursor-pointer"
            >
              <span>Spesifikasi teknis & arsitektur</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-muted)] transition-colors duration-300 group-hover:bg-[var(--ink)] group-hover:text-white">
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className={`lg:col-span-7 ${mirror ? "lg:order-1 lg:-ml-5" : ""}`}
          >
            <h4 className="px-4 sm:px-5 pb-2 text-[14px] font-semibold text-[var(--ink-muted)]">
              Cara kerjanya sehari-hari
            </h4>

            <ol className="space-y-1">
              {project.humanSteps.map((step, i) => {
                const isOpen = activeStep === i;
                return (
                  <li key={step.step}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(i)}
                      onMouseEnter={() => setActiveStep(i)}
                      onFocus={() => setActiveStep(i)}
                      className="relative w-full text-left rounded-2xl px-4 sm:px-5 py-4 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
                    >
                      {isOpen && (
                        <motion.span
                          layoutId={`step-card-${project.id}`}
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-2xl bg-white border border-[var(--border)] shadow-[var(--shadow-soft)]"
                        />
                      )}
                      <span className="relative z-10 flex items-start gap-4">
                        <span
                          className={`font-condensed text-lg font-extrabold leading-none pt-[3px] tabular-nums transition-colors duration-200 ${
                            isOpen ? "text-[var(--orange)]" : "text-[var(--ink-faint)]"
                          }`}
                        >
                          {step.step}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                            {step.title}
                          </span>
                          <span
                            className={`block text-[14px] leading-relaxed mt-1 transition-colors duration-200 ${
                              isOpen ? "text-[var(--ink-muted)]" : "text-[var(--ink-muted)]/80"
                            }`}
                          >
                            {step.description}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </div>

        {/* ================= SEBELUM → SESUDAH ================= */}
        {project.showcase && <ProjectShowcase showcase={project.showcase} />}
      </div>
    </section>
  );
}
