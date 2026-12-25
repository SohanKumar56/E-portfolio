import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  Layers,
  Wrench,
} from "lucide-react";
import type { SkillCategory } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";

interface SkillsProps {
  categories: SkillCategory[];
}

const categoryIconMap: Record<string, typeof Code2> = {
  "programming-languages": Code2,
  "data-analysis-viz": BarChart3,
  "machine-learning": Cpu,
  "frameworks-libraries": Layers,
  databases: Database,
  "developer-tools": Wrench,
};

export function Skills({ categories }: SkillsProps) {
  return (
    <section id="skills" className="scroll-mt-20 py-5 sm:py-7">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="section-card p-7 sm:p-10 lg:p-12">
          <Reveal>
            <SectionHeading
              eyebrow="Skills"
              title="Languages, libraries, databases & tools."
              description="Structured across programming, data analysis, machine learning, frameworks, databases, and developer tooling."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = categoryIconMap[category.id] ?? Code2;
              return (
                <Reveal key={category.id} delay={index * 60}>
                  <article className="group flex h-full flex-col rounded-2xl border border-blue-100 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600 transition-colors group-hover:border-blue-300 group-hover:bg-blue-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-semibold tracking-tight text-slate-950">
                        {category.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {category.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-[13px] font-medium text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-slate-950"
                        >
                          <TechIcon name={skill} className="h-4 w-4 shrink-0" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
