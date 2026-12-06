"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AUTHOR, PROJECTS, type ProjectId } from "@/data/projects";
import { AcraftLogo } from "./AcraftLogo";

interface FooterProps {
  onJumpProject: (id: ProjectId) => void;
}

export function Footer({ onJumpProject }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)] bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-3.5">
            <AcraftLogo className="h-6 w-auto shrink-0" />
            <div>
              <div className="text-[14.5px] font-semibold text-[var(--ink)]">{AUTHOR.name}</div>
              <div className="text-[13.5px] text-[var(--ink-muted)] mt-0.5">
                {AUTHOR.role} · {AUTHOR.institution}
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium text-[var(--ink-muted)]">
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onJumpProject(p.id)}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                {p.name}
              </button>
            ))}
            <a
              href={`mailto:${AUTHOR.email}`}
              className="hover:text-[var(--ink)] transition-colors"
            >
              Email
            </a>
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--orange)] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#top"
              aria-label="Kembali ke atas"
              className="group h-9 w-9 rounded-full border border-[var(--border-strong)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
            >
              <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </nav>
        </div>
      </div>

      {/* Wordmark besar sebagai penutup halaman */}
      <a
        href="#top"
        aria-label="Acraft. — kembali ke atas"
        className="group mx-auto mt-12 sm:mt-16 block max-w-6xl overflow-hidden px-5 sm:px-8 pb-6 sm:pb-8 select-none"
      >
        <div className="font-condensed font-extrabold text-[var(--ink)] text-center leading-[0.82] tracking-[-0.06em] text-[25.5vw] lg:text-[22.5rem]">
          Acraft
          <span className="ml-[0.035em] inline-block text-[var(--orange)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-[0.06em] motion-reduce:transition-none">
            .
          </span>
        </div>
      </a>
    </footer>
  );
}
