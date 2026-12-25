import type { MetadataRoute } from "next";
import { getProfile } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  const { siteUrl } = getProfile();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
