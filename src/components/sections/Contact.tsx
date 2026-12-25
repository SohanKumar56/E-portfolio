import { ArrowUpRight, Clock, Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/types";
import { LeetCodeIcon } from "@/components/ui/LeetCodeIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getMailtoHref, isValidExternalUrl } from "@/lib/utils";

interface ContactProps {
  profile: Profile;
  headingAsPageTitle?: boolean;
}

export function Contact({
  profile,
  headingAsPageTitle = false,
}: ContactProps) {
  const githubUrl = isValidExternalUrl(profile.social.github)
    ? profile.social.github
    : undefined;
  const linkedinUrl = isValidExternalUrl(profile.social.linkedin)
    ? profile.social.linkedin
    : undefined;
  const leetcodeUrl = isValidExternalUrl(profile.social.leetcode)
    ? profile.social.leetcode
    : undefined;
  const mailtoHref = getMailtoHref(profile.social.email);

  const channels = [
    {
      id: "email",
      label: "Email",
      value: profile.social.email ?? "Add email in src/content/profile.ts",
      href: mailtoHref,
      icon: Mail,
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: linkedinUrl ? "Connect on LinkedIn" : "Add LinkedIn URL in profile.ts",
      href: linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: githubUrl ? "Explore repositories" : "Add GitHub URL in profile.ts",
      href: githubUrl,
      icon: Github,
      external: true,
    },
    {
      id: "leetcode",
      label: "LeetCode",
      value: leetcodeUrl ? "View coding profile" : "Add LeetCode URL in profile.ts",
      href: leetcodeUrl,
      icon: LeetCodeIcon,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className={
        headingAsPageTitle
          ? "scroll-mt-20 py-10 sm:py-14"
          : "scroll-mt-20 pt-5 pb-14 sm:pt-7 sm:pb-20"
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="section-card p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/12 blur-[90px]"
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                {headingAsPageTitle ? (
                  <div>
                    <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-700 uppercase">
                      Contact
                    </p>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                      Let&apos;s connect.
                    </h1>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                      Open to software engineering, AI/ML, and data analytics
                      internship opportunities, collaborations, and thoughtful
                      technical conversations.
                    </p>
                  </div>
                ) : (
                  <SectionHeading
                    eyebrow="Contact"
                    title="Let's connect."
                    description="Open to internship opportunities in AI/ML, software engineering, and data analytics, as well as technical collaborations."
                  />
                )}

                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send an Email
                  </a>
                ) : (
                  <p className="mt-6 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/80 px-4 py-2.5 text-xs text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    Direct contact links are ready to configure in{" "}
                    <code className="font-mono text-slate-900">
                      src/content/profile.ts
                    </code>
                  </p>
                )}
              </div>

              <div className="space-y-3 lg:col-span-6">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  if (channel.href) {
                    return (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white/95 p-4 shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-950">
                              {channel.label}
                            </p>
                            <p className="truncate text-xs text-slate-600">
                              {channel.value}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  }

                  return (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-blue-200 bg-white/75 p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-500">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800">
                            {channel.label}
                          </p>
                          <p className="truncate font-mono text-xs text-slate-500">
                            {channel.value}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] text-slate-500 uppercase">
                        Pending
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
