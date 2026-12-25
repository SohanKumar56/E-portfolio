import type { Profile } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className="scroll-mt-20 py-5 sm:py-7">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="section-card p-7 sm:p-10 lg:p-12">
            <div className="max-w-3xl">
              <SectionHeading
                eyebrow="About"
                title="Building practical solutions through data and engineering."
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                {profile.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
