import { MetadataRoute } from "next";
import { portfolioConfig } from "@/data/portfolioData";
import { COMMERCIAL_SERVICES } from "@/data/servicesData";
import { getPublishedInsights } from "@/data/insightsData";

// Content-driven modification dates (avoid synthetic "today" dates on every request — ticket S04)
const CONTENT_DATES = {
  home: "2026-12-20",
  services: "2026-12-20",
  projects: "2026-12-20",
  insights: "2026-12-21",
  resources: "2026-12-21",
  workflow: "2026-12-20",
  partnership: "2026-12-20",
  agency: "2026-12-16",
  about: "2026-12-20",
  contact: "2026-12-21",
  privacy: "2026-12-21",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioConfig.siteUrl;
  const publishedInsights = getPublishedInsights();

  return [
    {
      url: `${baseUrl}`,
      lastModified: CONTENT_DATES.home,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: CONTENT_DATES.services,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...COMMERCIAL_SERVICES.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: CONTENT_DATES.services,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/projects`,
      lastModified: CONTENT_DATES.projects,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...portfolioConfig.projects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: CONTENT_DATES.projects,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/insights`,
      lastModified: CONTENT_DATES.insights,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...publishedInsights.map((article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/resources`,
      lastModified: CONTENT_DATES.resources,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources/project-estimator`,
      lastModified: CONTENT_DATES.resources,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/workflow`,
      lastModified: CONTENT_DATES.workflow,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/workflow/construction-branding`,
      lastModified: CONTENT_DATES.workflow,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/workflow/construction-systems`,
      lastModified: CONTENT_DATES.workflow,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/workflow/project-management`,
      lastModified: CONTENT_DATES.workflow,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/partnership`,
      lastModified: CONTENT_DATES.partnership,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/agency`,
      lastModified: CONTENT_DATES.agency,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: CONTENT_DATES.about,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: CONTENT_DATES.contact,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: CONTENT_DATES.privacy,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
