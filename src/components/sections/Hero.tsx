import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Star,
  Trophy,
} from "lucide-react";
import type { HeroHighlight, Profile } from "@/types";
import { LeetCodeIcon } from "@/components/ui/LeetCodeIcon";
import { getMailtoHref, isValidExternalUrl } from "@/lib/utils";

const highlightIconMap: Record<HeroHighlight["icon"], typeof GraduationCap> = {
  graduation: GraduationCap,
  star: Star,
  trophy: Trophy,
};

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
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

  const showAvatar = Boolean(profile.avatar && profile.avatarAvailable);
  const resumeReady = Boolean(profile.resumeUrl && profile.resumeAvailable);

  return (
    <section
      id="home"
      className="relative overflow-hidden"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid mask-radial-fade opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-180px] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-20 sm:pt-24 sm:pb-24">
        <div
          className={
            showAvatar
              ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-14"
              : "max-w-3xl"
          }
        >
          <div className={showAvatar ? "lg:col-span-7" : undefined}>
          {/* Availability Indicator */}
          {profile.availability.openToWork ? (
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/75 px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
              <span>{profile.availability.label}</span>
            </div>
          ) : null}

          {/* Name & Headline */}
          <h1 className="animate-fade-up animation-delay-100 mt-7 text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
            {profile.name}
          </h1>
          <p className="animate-fade-up animation-delay-100 mt-4 font-mono text-sm font-medium tracking-wide text-blue-400 sm:text-base">
            {profile.headline}
          </p>

          {/* Tagline & Intro */}
          <p className="animate-fade-up animation-delay-200 mt-6 text-xl leading-snug font-medium text-zinc-200 sm:text-2xl">
            {profile.tagline}
          </p>
          <p className="animate-fade-up animation-delay-200 mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            {profile.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="animate-fade-up animation-delay-300 mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)] transition-all hover:bg-blue-500"
            >
              View Projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            {resumeReady && profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-blue-500/50 hover:bg-zinc-800/80"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Resume
              </a>
            ) : (
              <span
                title="Add your PDF at public/resume/Sohan_Kumar_Resume.pdf"
                className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-3 text-sm font-medium text-zinc-500"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Resume
              </span>
            )}

            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/80"
            >
              Get in Touch
            </Link>
          </div>

          {/* Social Links */}
          <div className="animate-fade-up animation-delay-300 mt-8 flex items-center gap-3">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-all hover:border-blue-500/40 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="GitHub (add link in profile)"
                title="Add GitHub URL in src/content/profile.ts"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/40 text-zinc-500 transition-colors hover:border-zinc-700 hover:text-zinc-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}

            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-all hover:border-blue-500/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="LinkedIn (add link in profile)"
                title="Add LinkedIn URL in src/content/profile.ts"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/40 text-zinc-500 transition-colors hover:border-zinc-700 hover:text-zinc-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}

            {leetcodeUrl ? (
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-all hover:border-blue-500/40 hover:text-white"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
            ) : null}

            {mailtoHref ? (
              <a
                href={mailtoHref}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-all hover:border-blue-500/40 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                aria-label="Email (add address in profile)"
                title="Add email address in src/content/profile.ts"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/40 text-zinc-500 transition-colors hover:border-zinc-700 hover:text-zinc-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}

            {profile.social.location ? (
              <span className="ml-2 border-l border-zinc-800 pl-4 font-mono text-xs text-zinc-500">
                {profile.social.location}
              </span>
            ) : null}
          </div>
          </div>

          {/* Profile Portrait */}
          {showAvatar && profile.avatar ? (
            <div className="animate-fade-up animation-delay-200 mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:col-span-5 lg:ml-auto lg:max-w-[400px]">
              <div className="group relative">
                {/* Subtle electric blue ambient glow behind frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-blue-600/15 opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#111114] p-2 shadow-2xl transition-colors duration-300 group-hover:border-blue-500/40">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-950">
                    <Image
                      src={profile.avatar}
                      alt={profile.avatarAlt ?? profile.name}
                      fill
                      priority
                      sizes="(max-width: 640px) 340px, (max-width: 1024px) 380px, 400px"
                      className="object-cover object-[center_14%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    {/* Subtle edge vignette to blend portrait into near-black theme */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/55 via-transparent to-[#09090b]/15"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Highlights Bar */}
        {profile.heroHighlights && profile.heroHighlights.length > 0 ? (
          <div className="animate-fade-up animation-delay-300 mt-10 overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0d101b]/85 backdrop-blur-md shadow-[0_18px_45px_-20px_rgba(0,0,0,0.8)] sm:mt-12">
            <div className="grid grid-cols-1 divide-y divide-zinc-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {profile.heroHighlights.map((item) => {
                const Icon = highlightIconMap[item.icon];
                const isGold = item.icon === "star" || item.icon === "trophy";
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.025]"
                  >
                    <Icon
                      className={
                        item.icon === "star"
                          ? "h-7 w-7 shrink-0 fill-amber-400 text-amber-400"
                          : isGold
                            ? "h-7 w-7 shrink-0 text-amber-400"
                            : "h-7 w-7 shrink-0 text-zinc-200"
                      }
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-base font-semibold tracking-tight text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-snug text-zinc-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
