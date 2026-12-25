import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Sohan Kumar for internship opportunities, technical collaborations, and software or AI/ML roles.",
};

export default function ContactPage() {
  const profile = getProfile();

  return <Contact profile={profile} headingAsPageTitle />;
}
