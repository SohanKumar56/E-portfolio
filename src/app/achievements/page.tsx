import type { Metadata } from "next";
import { Achievements } from "@/components/sections/Achievements";
import { getAchievements } from "@/lib/content";

export const metadata: Metadata = {
  title: "Achievements & Certifications",
  description:
    "Certifications, academic awards, and subject topper honors earned by Sohan Kumar.",
};

export default function AchievementsPage() {
  const achievements = getAchievements();

  return <Achievements achievements={achievements} headingAsPageTitle />;
}
