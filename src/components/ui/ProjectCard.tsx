"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Github, Sparkles } from "lucide-react";
import type { Project } from "@/types";
import { cn, isValidExternalUrl } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onViewDetails?: (project: Project) => void;
  className?: string;
}

export function ProjectCard({
  project,
  onViewDetails,
  className,
}: ProjectCardProps) {
  const hasGithub = isValidExternalUrl(project.githubUrl);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-lg",
        className
      )}
    >
      {/* Visual Preview */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-blue-100 bg-zinc-950">
        {project.image && project.imageAvailable !== false ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized={project.image.toLowerCase().endsWith(".svg")}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-subtle-grid text-zinc-500">
            <span className="font-mono text-xs tracking-wider uppercase">
              {project.category}
            </span>
          </div>
        )}

        {/* Top badges */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-black/75 via-black/30 to-transparent p-4">
          <span className="rounded-full border border-zinc-700/70 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-sm">
            {project.category}
          </span>
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/40 bg-blue-950/70 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-300 backdrop-blur-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </span>
          ) : null}
        </div>
      </div>

      {/* Compact Summary Content */}
      <div className="flex flex-1 flex-col p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-blue-700">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {project.subtitle}
          </p>
        </div>

        {/* Tools / Tech stack */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
            <button
              type="button"
              onClick={() => onViewDetails?.(project)}
              className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              View Description
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 transition-colors hover:text-blue-700"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Code
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
