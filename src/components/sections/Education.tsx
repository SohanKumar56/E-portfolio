import { GraduationCap } from "lucide-react";
import type { Education as EducationItem } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface EducationProps {
  education: EducationItem[];
}

export function Education({ education }: EducationProps) {
  return (
    <section id="education" className="scroll-mt-20 py-5 sm:py-7">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="section-card p-7 sm:p-10 lg:p-12">
          <Reveal>
            <SectionHeading
              eyebrow="Education"
              title="Academic foundation."
              description="Formal training in Computer Engineering with a specialization in Artificial Intelligence and Machine Learning."
            />
          </Reveal>

          <div className="mt-10 space-y-6">
            {education.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <article className="group rounded-2xl border border-blue-100 bg-white/95 p-7 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-md sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-800">
                          {item.degree}
                          {item.university ? (
                            <>
                              <span className="mx-2 text-slate-400" aria-hidden="true">
                                ·
                              </span>
                              <span className="font-normal text-slate-600">
                                {item.university}
                              </span>
                            </>
                          ) : null}
                        </p>
                        {item.specialization ? (
                          <p className="mt-1 text-sm font-medium text-blue-700">
                            Specialization: {item.specialization}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {item.period || item.score || item.status ? (
                      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1.5">
                        {item.period ? (
                          <span className="font-mono text-xs font-medium text-slate-500">
                            {item.period}
                          </span>
                        ) : null}
                        {item.score ? (
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
                            {item.score}
                          </span>
                        ) : item.status ? (
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-700">
                            {item.status}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>

                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="mt-6 space-y-2 border-t border-slate-200/80 pt-5 text-sm text-slate-600 sm:pl-16">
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
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
