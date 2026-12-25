"use client";

import Image from "next/image";
import { useEffect } from "react";
import { ArrowUpRight, Clock, Github, Sparkles, X } from "lucide-react";
import type { Project } from "@/types";
import { isValidExternalUrl } from "@/lib/utils";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasGithub = isValidExternalUrl(project.githubUrl);
  const hasLiveDemo = isValidExternalUrl(project.liveDemoUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-blue-200/80 bg-white text-slate-900 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-zinc-950/75 text-zinc-100 backdrop-blur-sm transition-colors hover:bg-zinc-900 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto">
          {/* Header visual */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950">
            {project.image && project.imageAvailable !== false ? (
              <Image
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                unoptimized={project.image.toLowerCase().endsWith(".svg")}
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-subtle-grid text-zinc-400">
                <span className="font-mono text-xs tracking-wider uppercase">
                  {project.category}
                </span>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
              <span className="rounded-full border border-zinc-700/70 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-sm">
                {project.category}
              </span>
              {project.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/40 bg-blue-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-300 backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Featured
                </span>
              ) : null}
            </div>
          </div>

          {/* Details body */}
          <div className="p-6 sm:p-8">
            <h3
              id="project-modal-title"
              className="text-2xl font-semibold tracking-tight text-slate-950"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-blue-700">
              {project.subtitle}
            </p>

            {/* Key Metrics */}
            {project.metrics && project.metrics.length > 0 ? (
              <dl className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dt className="truncate font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase">
                      {metric.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-slate-950">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {/* Full Description */}
            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">
                Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {project.description}
              </p>
            </div>

            {/* Highlights */}
            {project.highlights.length > 0 ? (
              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Technologies */}
            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">
                Technologies &amp; Tools
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center gap-4">
                {hasGithub ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Source Code
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Repository link pending
                  </span>
                )}

                {hasLiveDemo ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
