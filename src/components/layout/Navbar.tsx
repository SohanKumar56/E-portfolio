"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Profile } from "@/types";
import { cn } from "@/lib/utils";

interface NavbarProps {
  profile: Profile;
}

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Contact", href: "/#contact" },
];

const sectionLabels: Record<string, string> = {
  home: "Home",
  about: "About",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  achievements: "Achievements",
  contact: "Contact",
};

export function Navbar({ profile }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const updateActiveSection = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main > section[id]")
      );
      if (sections.length === 0) return;

      const focalY = Math.min(240, window.innerHeight * 0.35);
      let current = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= focalY) {
          current = section.id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/#projects") return pathname === "/projects";
    if (href === "/#achievements") return pathname === "/achievements";
    if (href === "/#contact") return pathname === "/contact";
    return false;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md"
          : "border-b border-transparent bg-[#09090b]/60 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-1 font-mono text-lg font-bold tracking-tight text-white transition-colors hover:text-blue-400"
            aria-label={`${profile.name} home`}
          >
            <span>{profile.initials.replace(".", "")}</span>
            <span className="text-blue-500 transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </Link>

          {pathname === "/" && sectionLabels[activeSection] ? (
            <span className="rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-blue-400 uppercase md:hidden">
              {sectionLabels[activeSection]}
            </span>
          ) : null}
        </div>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-blue-500/10 text-blue-400"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Subtle reading/section progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-blue-500 to-sky-400 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-b border-zinc-800 bg-[#09090b]/95 px-6 pt-2 pb-5 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
