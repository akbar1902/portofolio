"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ArrowRight,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

interface ProjectChapterProps {
  project: ProjectItem;
  onOpenDossier: () => void;
}

export function ProjectChapter({ project, onOpenDossier }: ProjectChapterProps) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const screens = project.screens;
  const activeScreen = screens[screenIdx] ?? screens[0];

  const prevScreen = () =>
    setScreenIdx((i) => (i - 1 + screens.length) % screens.length);
  const nextScreen = () =>
    setScreenIdx((i) => (i + 1) % screens.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") prevScreen();
      if (e.key === "ArrowRight") nextScreen();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  });

  return (
    <section
      id={`project-${project.id}`}
      data-project-id={project.id}
      className="py-16 sm:py-24 border-t border-[var(--border)] scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        {/* ================= HEADER ROW ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center shrink-0 drop-shadow-[0_10px_20px_rgba(18,18,16,0.12)]">
              <img
                src={project.iconSrc}
                alt={`Logo ${project.name}`}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                <span className="font-mono text-[11px] font-semibold text-[var(--orange)]">
                  {project.index}
                </span>
                <span>·</span>
                <span>{project.category}</span>
                {project.version && (
                  <>
                    <span>·</span>
                    <span className="font-mono text-[11px]">{project.version}</span>
                  </>
                )}
              </div>
              <h2 className="font-condensed font-extrabold text-3xl sm:text-4xl tracking-[-0.035em] leading-[1.02] text-[var(--ink)] mt-1">
                {project.name}
              </h2>
              <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] mt-1 max-w-xl">
                {project.fullName} — {project.shortDesc}
              </p>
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[var(--orange)] hover:-translate-y-0.5 active:scale-95"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-4 py-2.5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                </a>
              )
            )}
          </div>
        </motion.div>

        {/* ================= 100% REAL APP SCREENSHOT GALLERY ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="rounded-[24px] border border-[var(--border)] bg-white p-3 sm:p-4 shadow-[var(--shadow-card)] space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {screens.map((scr, idx) => {
                const active = idx === screenIdx;
                return (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => setScreenIdx(idx)}
                    className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? "text-[var(--ink)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`screen-pill-${project.id}`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)]"
                      />
                    )}
                    <span className="relative z-10">{scr.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 ml-auto">
              {screens.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevScreen}
                    aria-label="Tampilan sebelumnya"
                    className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextScreen}
                    aria-label="Tampilan berikutnya"
                    className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Perbesar tampilan"
                className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Perbesar</span>
              </button>
            </div>
          </div>

          <div
            onClick={() => setLightboxOpen(true)}
            className="group relative w-full rounded-[16px] overflow-hidden border border-[var(--border)] bg-[#F2F2EE] cursor-zoom-in"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeScreen.src}
                src={activeScreen.src}
                alt={`${project.name} — ${activeScreen.label}`}
                initial={{ opacity: 0, scale: 1.008 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.995 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="w-full h-auto block"
              />
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 pt-0.5 text-xs text-[var(--ink-muted)]">
            <span>{activeScreen.caption}</span>
            <span className="font-mono text-[11px] text-[var(--ink-faint)]">
              {screenIdx + 1} / {screens.length}
            </span>
          </div>
        </motion.div>

        {/* ================= CLEAN ASYMMETRIC HUMAN-FRIENDLY EDITORIAL EXPLANATION ================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-2 items-start"
        >
          {/* Left 5 cols: Plain-Language Story + 3 Human Facts + Optional Tech Specs Link */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="font-condensed text-2xl sm:text-[28px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--ink)]">
                {project.plainHeadline}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                {project.plainStory}
              </p>
            </div>

            {/* 3 Clean Inline Impact Facts (zero boxy cards!) */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--border)]">
              {project.quickFacts.map((fact) => (
                <div key={fact.value} className="space-y-1">
                  <div className="font-condensed text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[var(--ink)] leading-tight">
                    {fact.value}
                  </div>
                  <div className="text-[12px] leading-snug text-[var(--ink-muted)]">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Quiet link to open technical architecture drawer for technical reviewers */}
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenDossier}
                className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--ink)] hover:text-[var(--orange)] transition-colors cursor-pointer"
              >
                <span className="underline underline-offset-4 decoration-[var(--border-strong)] group-hover:decoration-[var(--orange)]">
                  Lihat spesifikasi teknis & arsitektur
                </span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Right 7 cols: Interactive Clean Step-by-Step Story (effortless to scan for anyone) */}
          <div className="lg:col-span-7 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--ink-faint)] px-4 pb-1">
              Cara kerjanya sehari-hari
            </div>

            <div className="space-y-1.5">
              {project.humanSteps.map((step, i) => {
                const isOpen = activeStep === i;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    onMouseEnter={() => setActiveStep(i)}
                    className="relative w-full text-left rounded-2xl px-4 sm:px-5 py-4 cursor-pointer"
                  >
                    {isOpen && (
                      <motion.span
                        layoutId={`step-card-${project.id}`}
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-2xl bg-white border border-[var(--border)] shadow-[var(--shadow-soft)]"
                      />
                    )}
                    <div className="relative z-10 flex items-start gap-4">
                      <span
                        className={`font-condensed text-lg font-extrabold leading-none pt-0.5 transition-colors duration-200 ${
                          isOpen ? "text-[var(--orange)]" : "text-[var(--ink-faint)]"
                        }`}
                      >
                        {step.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                            isOpen ? "text-[var(--ink)]" : "text-[var(--ink)]/70"
                          }`}
                        >
                          {step.title}
                        </div>
                        <p
                          className={`text-[13.5px] leading-relaxed mt-1 transition-colors duration-200 ${
                            isOpen ? "text-[var(--ink-muted)]" : "text-[var(--ink-faint)]"
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ================= FULLSCREEN LIGHTBOX ================= */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl space-y-3"
            >
              <div className="flex items-center justify-between text-white">
                <div className="text-sm font-semibold">
                  {project.name} · {activeScreen.label}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Tutup layar penuh"
                  className="h-9 w-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-white shadow-2xl">
                <img
                  src={activeScreen.src}
                  alt={`${project.name} — ${activeScreen.label}`}
                  className="w-full max-h-[78vh] object-contain bg-[#F6F6F4]"
                />
                {screens.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevScreen}
                      aria-label="Sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextScreen}
                      aria-label="Berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="text-center text-xs text-white/80">
                {activeScreen.caption}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
