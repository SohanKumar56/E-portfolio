import type { MetadataRoute } from "next";
import { getProfile } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getProfile();
  const routes = ["", "/projects", "/achievements", "/contact"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
