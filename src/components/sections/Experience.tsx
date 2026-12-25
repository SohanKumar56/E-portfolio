import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import type { Experience as ExperienceItem } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-20 py-5 sm:py-7">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="section-card p-7 sm:p-10 lg:p-12">
          <Reveal>
            <SectionHeading
              eyebrow="Experience"
              title="Roles & practical experience."
              description="Internships, research engagements, and technical roles added directly through the central content layer."
            />
          </Reveal>

          {experiences.length > 0 ? (
            <div className="mt-10 space-y-6">
              {experiences.map((item, index) => (
                <Reveal key={item.id} delay={index * 70}>
                  <article className="rounded-2xl border border-blue-100 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-md sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-semibold text-slate-950">
                            {item.role}
                          </h3>
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                            {item.type}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-600">
                          {item.organization}
                          {item.location ? ` · ${item.location}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-slate-500">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>

                    {item.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-2 text-sm text-slate-700">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-600"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.technologies && item.technologies.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal delay={80}>
              <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-blue-200 bg-white/85 p-7 shadow-sm sm:flex-row sm:items-center sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      Currently seeking internship opportunities
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">
                      I am actively looking for software engineering, AI/ML, and
                      data analytics internships where I can contribute to real
                      systems and learn from experienced engineering teams.
                    </p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  Get in touch
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
