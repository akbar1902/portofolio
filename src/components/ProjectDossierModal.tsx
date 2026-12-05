"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS, type ProjectId } from "@/data/projects";

interface ProjectDossierModalProps {
  projectId: ProjectId | null;
  onClose: () => void;
  onSelectProject: (id: ProjectId) => void;
}

export function ProjectDossierModal({
  projectId,
  onClose,
  onSelectProject,
}: ProjectDossierModalProps) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const goPrev = () => {
    if (idx < 0) return;
    onSelectProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].id);
  };

  const goNext = () => {
    if (idx < 0) return;
    onSelectProject(PROJECTS[(idx + 1) % PROJECTS.length].id);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex justify-end"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-2xl bg-[var(--bg)] border-l border-[var(--border)] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[var(--border)] bg-white">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 flex items-center justify-center shrink-0 drop-shadow-xs">
                  <img
                    src={project.iconSrc}
                    alt={project.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--ink)] truncate">
                    {project.fullName}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] truncate">
                    {project.platform}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Proyek sebelumnya"
                  className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Proyek berikutnya"
                  className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup"
                  className="ml-1 h-8 w-8 rounded-lg bg-[var(--ink)] text-white flex items-center justify-center hover:bg-[var(--orange)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                        link.kind === "primary"
                          ? "bg-[var(--ink)] text-white hover:bg-[var(--orange)]"
                          : "border border-[var(--border-strong)] bg-white text-[var(--ink)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Roles / Sources */}
              <div className="space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-faint)]">
                  {project.rolesTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.rolesOrSources.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[var(--border)] bg-white p-4 space-y-1"
                    >
                      <div className="text-sm font-semibold text-[var(--ink)]">
                        {item.title}
                      </div>
                      <div className="font-mono text-[10.5px] text-[var(--orange)]">
                        {item.subtitle}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--ink-muted)] pt-1">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Workflow */}
              <div className="space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-faint)]">
                  Alur Kerja End-to-End
                </div>
                <div className="space-y-2.5">
                  {project.workflow.map((w) => (
                    <div
                      key={w.step}
                      className="rounded-xl border border-[var(--border)] bg-white p-4 flex items-start gap-3.5"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--orange)] pt-0.5">
                        {w.step}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--ink)]">
                          {w.title}
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--ink-muted)] mt-0.5">
                          {w.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-3 pb-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-faint)]">
                  Arsitektur & Tech Stack
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.techStack.map((grp) => (
                    <div
                      key={grp.group}
                      className="rounded-xl border border-[var(--border)] bg-white p-4 space-y-2"
                    >
                      <div className="text-xs font-semibold text-[var(--ink)]">
                        {grp.group}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[var(--bg)] border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
