"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AUTHOR, PROJECTS, type ProjectId } from "@/data/projects";
import { AcraftLogo } from "./AcraftLogo";

interface NavbarProps {
  activeProject: ProjectId | null;
  onJumpProject: (id: ProjectId) => void;
}

export function Navbar({ activeProject, onJumpProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showChips, setShowChips] = useState(false);
  const chipRow = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Deretan proyek (khusus HP) muncul setelah melewati hero
      setShowChips(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Geser chip proyek aktif ke tengah deretan (tanpa ikut menggulir halaman)
  useEffect(() => {
    const row = chipRow.current;
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${activeProject}"]`);
    if (!row || !chip) return;
    const left = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [activeProject]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-50 bg-[var(--orange)]"
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--bg)]/88 backdrop-blur-xl border-b border-[var(--border)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
          {/* Logo titik + blok, tanpa latar, lalu wordmark Acraft. */}
          <a href="#top" className="group inline-flex items-center gap-3 focus:outline-none">
            <AcraftLogo className="h-5 w-auto" />
            <span className="font-condensed text-[23px] font-extrabold tracking-[-0.045em] text-[var(--ink)] leading-none">
              Acraft<span className="text-[var(--orange)]">.</span>
            </span>
          </a>

          {/* Center Clean Project Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {PROJECTS.map((project) => {
              const active = activeProject === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onJumpProject(project.id)}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {project.name}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--orange)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5">
          <a
            href="#tentang"
            className="hidden md:inline text-[13.5px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            Kontak
          </a>
          <a
            href={AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] pl-4 pr-3.5 py-2 text-[13.5px] font-semibold text-white transition-[background-color,translate,scale] duration-300 hover:bg-black hover:-translate-y-0.5 active:scale-95"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          </div>
        </nav>

        {/* Deretan proyek untuk layar HP */}
        <div
          aria-hidden={!showChips}
          className={`md:hidden absolute inset-x-0 top-full border-b border-[var(--border)] bg-[var(--bg)]/95 transition-[opacity,translate] duration-300 ease-out ${
            showChips ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2"
          }`}
        >
          <div
            ref={chipRow}
            className="flex gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROJECTS.map((project) => {
              const active = activeProject === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-chip={project.id}
                  tabIndex={showChips ? 0 : -1}
                  onClick={() => onJumpProject(project.id)}
                  className="relative shrink-0 rounded-full px-3.5 py-1.5 text-[14px] font-medium cursor-pointer active:scale-95 transition-transform"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-chip"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[var(--ink)]"
                    />
                  )}
                  <span
                    className={`relative transition-colors duration-200 ${
                      active ? "text-white" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {project.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
}
