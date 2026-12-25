export interface SocialLinks {
  github?: string;
  linkedin?: string;
  leetcode?: string;
  email?: string;
  location?: string;
}

export interface HeroHighlight {
  id: string;
  icon: "graduation" | "star" | "trophy";
  title: string;
  subtitle: string;
}

export interface Profile {
  name: string;
  initials: string;
  headline: string;
  tagline: string;
  heroIntro: string;
  heroHighlights?: HeroHighlight[];
  avatar?: string;
  avatarAlt?: string;
  /** Resolved server-side by `src/lib/content.ts` */
  avatarAvailable?: boolean;
  resumeUrl?: string;
  /** Resolved server-side by `src/lib/content.ts` */
  resumeAvailable?: boolean;
  availability: {
    openToWork: boolean;
    label: string;
  };
  about: {
    paragraphs: string[];
    interests: string[];
  };
  siteUrl: string;
  social: SocialLinks;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  category: string;
  image?: string;
  imageAlt?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  metrics?: ProjectMetric[];
  /**
   * Optional flag resolved by the content layer when local image assets
   * exist inside `public/`. UI components never touch the filesystem.
   */
  imageAvailable?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  university?: string;
  period?: string;
  score?: string;
  status?: string;
  highlights?: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: "Internship" | "Research" | "Full-Time" | "Part-Time" | "Project Role" | "Volunteer";
  summary: string;
  highlights: string[];
  technologies?: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  issuerLogo?: "nptel" | "aws" | "lt";
  year?: string;
  badge: string;
  description: string;
  certificateImage?: string;
  certificatePdf?: string;
  verificationUrl?: string;
  /** Resolved server-side by `src/lib/content.ts` */
  imageAvailable?: boolean;
  pdfAvailable?: boolean;
}
