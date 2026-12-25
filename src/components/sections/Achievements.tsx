import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Achievement } from "@/types";
import { AchievementCard } from "@/components/ui/AchievementCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AchievementsProps {
  achievements: Achievement[];
  showViewAllLink?: boolean;
  headingAsPageTitle?: boolean;
}

export function Achievements({
  achievements,
  showViewAllLink = false,
  headingAsPageTitle = false,
}: AchievementsProps) {
  return (
    <section
      id="achievements"
      className={
        headingAsPageTitle ? "scroll-mt-20 py-10 sm:py-14" : "scroll-mt-20 py-5 sm:py-7"
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="section-card p-7 sm:p-10 lg:p-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              {headingAsPageTitle ? (
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-700 uppercase">
                    Achievements &amp; Certifications
                  </p>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                    Academic honors &amp; credentials.
                  </h1>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Selected certifications, competitive exam recognition, and
                    subject topper awards.
                  </p>
                </div>
              ) : (
                <SectionHeading
                  eyebrow="Achievements & Certifications"
                  title="Honors & recognized coursework."
                  description="Verified academic recognitions and technical certifications."
                />
              )}

              {showViewAllLink ? (
                <Link
                  href="/achievements"
                  className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-700 transition-colors hover:text-blue-800"
                >
                  View All
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ) : null}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.id} delay={index * 70}>
                <AchievementCard achievement={achievement} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
