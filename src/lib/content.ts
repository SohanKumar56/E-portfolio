import "server-only";
import fs from "node:fs";
import path from "node:path";

import { achievements } from "@/content/achievements";
import { educationList } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import type {
  Achievement,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from "@/types";

/**
 * Data access layer.
 * UI components consume portfolio content through these functions rather than
 * importing data sources directly, enabling a seamless future migration to
 * Supabase or another headless CMS without refactoring presentation components.
 */

function publicAssetExists(publicPath?: string): boolean {
  if (!publicPath || !publicPath.startsWith("/")) return false;
  try {
    const normalized = path.normalize(publicPath.replace(/^\/+/, ""));
    const fullPath = path.join(process.cwd(), "public", normalized);
    const publicRoot = path.join(process.cwd(), "public");
    if (!fullPath.startsWith(publicRoot)) return false;
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

export function getProfile(): Profile {
  return {
    ...profile,
    avatarAvailable: publicAssetExists(profile.avatar),
    resumeAvailable: publicAssetExists(profile.resumeUrl),
  };
}

export function getSkillCategories(): SkillCategory[] {
  return skillCategories;
}

export function getProjects(): Project[] {
  return projects.map((project) => ({
    ...project,
    imageAvailable: publicAssetExists(project.image),
  }));
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getEducation(): Education[] {
  return educationList;
}

export function getExperiences(): Experience[] {
  return experiences;
}

export function getAchievements(): Achievement[] {
  return achievements.map((achievement) => ({
    ...achievement,
    imageAvailable: publicAssetExists(achievement.certificateImage),
    pdfAvailable: publicAssetExists(achievement.certificatePdf),
  }));
}
