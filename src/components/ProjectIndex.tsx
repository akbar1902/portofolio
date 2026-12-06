"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PROJECTS, type ProjectId } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Daftar ringkas keempat proyek tepat setelah hero — sekaligus jalan pintas ke tiap bagian. */
export function ProjectIndex({ onJumpProject }: { onJumpProject: (id: ProjectId) => void }) {
  const [hovered, setHovered] = useState<ProjectId | null>(null);

  return (
    <section data-project-id="" className="border-t border-[var(--border)] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center gap-2.5 px-1 sm:px-4">
          <span className="text-[14px] font-semibold text-[var(--ink-muted)]">Proyek</span>
          <span className="rounded-full bg-[var(--surface-muted)] border border-[var(--border)] px-2 py-px font-mono text-[12px] text-[var(--ink-muted)]">
            {PROJECTS.length}
          </span>
        </div>

        <ul className="mt-4" onMouseLeave={() => setHovered(null)}>
          {PROJECTS.map((p, i) => {
            const expansion = p.fullName.replace(`${p.name} — `, "");
            const isHover = hovered === p.id;
            return (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
                className="border-t border-[var(--border)] first:border-t-0"
              >
                <button
                  type="button"
                  onClick={() => onJumpProject(p.id)}
                  onMouseEnter={() => setHovered(p.id)}
                  onFocus={() => setHovered(p.id)}
                  className="group relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 sm:gap-6 rounded-2xl px-1 py-5 sm:px-4 sm:py-6 text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
                >
                  {isHover && (
                    <motion.span
                      layoutId="index-hover"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-x-0 -inset-y-px rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-soft)]"
                    />
                  )}

                  <span className="relative flex items-center gap-4 sm:gap-6">
                    <span className="hidden sm:block w-6 font-mono text-[13px] text-[var(--ink-faint)] tabular-nums">
                      {p.index}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.iconSrc}
                      alt=""
                      className="h-11 w-11 sm:h-[52px] sm:w-[52px] object-contain transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105"
                    />
                  </span>

                  <span className="relative min-w-0 sm:flex sm:items-baseline sm:gap-5">
                    <span className="block font-condensed text-[1.6rem] sm:text-[2.15rem] font-extrabold leading-none tracking-[-0.04em] text-[var(--ink)] whitespace-nowrap">
                      {p.name}
                    </span>
                    <span className="mt-1.5 block truncate text-[14px] sm:text-[15px] text-[var(--ink-muted)] sm:mt-0">
                      {expansion}
                    </span>
                  </span>

                  <span className="relative flex items-center gap-5">
                    <span className="hidden md:block text-[14px] text-[var(--ink-muted)] whitespace-nowrap">
                      {p.category}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink)] transition-[background-color,border-color,color] duration-300 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-white">
                      <ArrowDown className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                    </span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
