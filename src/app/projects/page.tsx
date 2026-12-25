import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  // description:
  //   "Explore AI/ML, computer vision, LLM routing, and robotics projects built by Sohan Kumar.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <Projects
      projects={projects}
      eyebrow="Projects"
      headingAsPageTitle
    />
  );
}
