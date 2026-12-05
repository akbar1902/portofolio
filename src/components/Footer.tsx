"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AUTHOR, PROJECTS, type ProjectId } from "@/data/projects";
import { AcraftLogo } from "./AcraftLogo";

interface FooterProps {
  onJumpProject: (id: ProjectId) => void;
}

export function Footer({ onJumpProject }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)] bg-white py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <AcraftLogo className="h-6 w-auto shrink-0" />
          <div>
            <div className="font-condensed text-xl font-extrabold tracking-[-0.035em] text-[var(--ink)] leading-none">
              Acraft<span className="text-[var(--orange)]">.</span>
            </div>
            <div className="text-xs text-[var(--ink-muted)] mt-1">
              {AUTHOR.name} · {AUTHOR.institution}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--ink-muted)]">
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
            href={AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--ink)] font-semibold hover:text-[var(--orange)] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="#top"
            aria-label="Kembali ke atas"
            className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
