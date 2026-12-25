"use client";

import { useState } from "react";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  projects: Project[];
  eyebrow?: string;
  headingAsPageTitle?: boolean;
}

export function Projects({
  projects,
  eyebrow = "Projects",
  headingAsPageTitle = false,
}: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className={cn(
        "scroll-mt-20",
        headingAsPageTitle ? "py-10 sm:py-14" : "py-5 sm:py-7"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="section-card p-7 sm:p-10 lg:p-12">
          <Reveal>
            {headingAsPageTitle ? (
              <h1 className="font-mono text-xs font-medium tracking-[0.2em] text-blue-700 uppercase">
                {eyebrow}
              </h1>
            ) : (
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-700 uppercase">
                {eyebrow}
              </p>
            )}
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 70}>
                <ProjectCard
                  project={project}
                  onViewDetails={(proj) => setSelectedProject(proj)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
