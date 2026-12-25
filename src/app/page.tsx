import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import {
  getAchievements,
  getEducation,
  getExperiences,
  getProfile,
  getProjects,
  getSkillCategories,
} from "@/lib/content";

export default function HomePage() {
  const profile = getProfile();
  const skillCategories = getSkillCategories();
  const projects = getProjects();
  const experiences = getExperiences();
  const education = getEducation();
  const achievements = getAchievements();

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills categories={skillCategories} />
      <Projects projects={projects} />
      <Experience experiences={experiences} />
      <Education education={education} />
      <Achievements achievements={achievements} showViewAllLink />
      <Contact profile={profile} />
    </>
  );
}
