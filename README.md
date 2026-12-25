# Sohan Kumar — Developer Portfolio

Modern, minimal, dark-mode personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

## Architecture

All portfolio content is cleanly separated from UI components inside `src/content/` and accessed exclusively through `src/lib/content.ts`. This makes day-to-day updates trivial and prepares the app for a future migration to Supabase or a headless CMS without rewriting components.

```text
src/
  app/              # App Router pages, layout, metadata, robots & sitemap
  components/
    layout/         # Navbar, Footer
    sections/       # Hero, About, Skills, Projects, Experience, Education, Achievements, Contact
    ui/             # ProjectCard, AchievementCard, Reveal, SectionHeading
  content/          # Central TypeScript data files (single source of truth)
  lib/              # Data access layer (content.ts) & shared helpers (utils.ts)
  types/            # TypeScript entity interfaces
public/
  images/
    profile/        # Optional profile photo
    projects/       # Project visuals
  certificates/     # Certificate images and PDFs
```

## Updating Content (No UI Edits Required)

- **Profile & Contact Links** (`src/content/profile.ts`): Add your real `github`, `linkedin`, `email`, and deployed `siteUrl`.
- **Projects** (`src/content/projects.ts`): Append new project objects and add real `githubUrl` / `liveDemoUrl` links when ready.
- **Experience** (`src/content/experience.ts`): Add internship or research entries following the commented template.
- **Achievements & Certificates** (`src/content/achievements.ts`): Place certificate images/PDFs in `public/certificates/` matching the configured paths.

## Local Development

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

Push to GitHub and import the repository into [Vercel](https://vercel.com). Update `siteUrl` in `src/content/profile.ts` to match your deployed domain so Open Graph, `robots.txt`, and `sitemap.xml` point to the live URL.
