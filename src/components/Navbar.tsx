"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { AUTHOR, PROJECTS, type ProjectId } from "@/data/projects";
import { AcraftLogo } from "./AcraftLogo";

interface NavbarProps {
  activeProject: ProjectId | null;
  onJumpProject: (id: ProjectId) => void;
}

export function Navbar({ activeProject, onJumpProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

          {/* Right Single Orange CTA */}
          <a
            href={AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="payway-orange-btn inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            GitHub
          </a>
        </nav>
      </header>
    </>
  );
}
