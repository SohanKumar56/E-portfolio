import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/types";
import { LeetCodeIcon } from "@/components/ui/LeetCodeIcon";
import { getMailtoHref, isValidExternalUrl } from "@/lib/utils";

interface FooterProps {
  profile: Profile;
}

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Achievements", href: "/achievements" },
  { label: "Contact", href: "/contact" },
];

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();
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

  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090b]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="font-mono text-lg font-bold tracking-tight text-white"
            >
              {profile.initials.replace(".", "")}
              <span className="text-blue-500">.</span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-zinc-400">
              {profile.headline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-label="GitHub link pending"
                title="Add GitHub URL in src/content/profile.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800/70 bg-zinc-950 text-zinc-600"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-label="LinkedIn link pending"
                title="Add LinkedIn URL in src/content/profile.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800/70 bg-zinc-950 text-zinc-600"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            {leetcodeUrl ? (
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
            ) : null}
            {mailtoHref ? (
              <a
                href={mailtoHref}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-label="Email pending"
                title="Add email address in src/content/profile.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800/70 bg-zinc-950 text-zinc-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-900 pt-6 text-xs text-zinc-500">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
