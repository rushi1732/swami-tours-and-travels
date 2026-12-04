import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { SEO_ROUTES } from "@/data/routePages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const coreRoutes = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "/fleet", priority: 0.9, freq: "monthly" as const },
    { path: "/packages", priority: 0.9, freq: "monthly" as const },
    { path: "/destinations", priority: 0.85, freq: "monthly" as const },
    { path: "/routes", priority: 0.85, freq: "weekly" as const },
    { path: "/book", priority: 0.85, freq: "monthly" as const },
    { path: "/about", priority: 0.75, freq: "monthly" as const },
    { path: "/contact", priority: 0.8, freq: "monthly" as const },
  ];

  const dynamicCorridors = SEO_ROUTES.map((r) => ({
    url: `${SITE_URL}/routes/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...coreRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.freq,
      priority: route.priority,
    })),
    ...dynamicCorridors,
  ];
}
