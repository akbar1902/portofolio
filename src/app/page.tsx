"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { PROJECTS, type ProjectId } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectChapter } from "@/components/ProjectChapter";
import { ProjectDossierModal } from "@/components/ProjectDossierModal";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null);
  const [dossierId, setDossierId] = useState<ProjectId | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-project-id]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-project-id") as ProjectId | null;
            if (id) setActiveProject(id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleJumpProject = (id: ProjectId) => {
    const el = document.getElementById(`project-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveProject(id);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <Navbar activeProject={activeProject} onJumpProject={handleJumpProject} />

        <main>
          <HeroSection onJumpProject={handleJumpProject} />

          {PROJECTS.map((project) => (
            <ProjectChapter
              key={project.id}
              project={project}
              onOpenDossier={() => setDossierId(project.id)}
            />
          ))}
        </main>

        <Footer onJumpProject={handleJumpProject} />

        <ProjectDossierModal
          projectId={dossierId}
          onClose={() => setDossierId(null)}
          onSelectProject={(id) => setDossierId(id)}
        />
      </div>
    </MotionConfig>
  );
}
