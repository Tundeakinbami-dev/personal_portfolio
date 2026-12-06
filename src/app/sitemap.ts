import type { MetadataRoute } from "next";
import { profileData } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { insightArticles } from "@/data/insights";

const LAST_MODIFIED = new Date("2026-12-05T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profileData.siteUrl.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = featuredProjects.map(
    (project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const insightRoutes: MetadataRoute.Sitemap = insightArticles.map(
    (article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [...staticRoutes, ...projectRoutes, ...insightRoutes];
}
