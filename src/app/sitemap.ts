import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getSitemapEvents } from "@/lib/events";
import { pastShows } from "@/content/shows";
import { services } from "@/content/services";
import { areas } from "@/content/areas";
import { cityProfiles, indexedCities } from "@/content/qa";
import { posts } from "@/content/blog";

// Service detail pages that are their own page (the other five redirect to
// the category pages already listed below).
const servicePages = services.filter((s) => !s.hasCategoryPage).map((s) => s.href);

const staticRoutes = [
  "/",
  "/what-we-do",
  "/about",
  "/services",
  "/weddings",
  "/corporate-events",
  "/private-events",
  "/destination-events",
  "/event-production",
  "/portfolio",
  "/founders",
  "/reels",
  "/galleries",
  "/work-with-us",
  "/blog",
  "/contact",
  "/concerts",
  "/concerts/events",
  "/concerts/about",
  "/concerts/partners",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getSitemapEvents().catch(() => []);
  return [
    ...[...staticRoutes, ...servicePages].map((p) => ({
      url: `${site.url}${p}`,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : p === "/concerts" || p === "/what-we-do" ? 0.9 : 0.7,
    })),
    ...areas.map((a) => ({
      url: `${site.url}/event-management/${a.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...cityProfiles
      .filter((c) => !areas.some((a) => a.slug === c.id) && indexedCities.has(c.id))
      .map((c) => ({
        url: `${site.url}/event-management/${c.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...events.map((e) => ({
      url: `${site.url}${e.experience === "LIVE" ? "/concerts/events/" : "/portfolio/"}${e.slug}`,
      lastModified: e.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...pastShows
      .filter((s) => !events.some((e) => e.slug === s.slug))
      .map((s) => ({ url: `${site.url}/concerts/events/${s.slug}`, lastModified: new Date(`${s.date}T00:00:00+05:30`), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
