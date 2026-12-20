import type { MetadataRoute } from "next";

// Fragment URLs (/#about, /#projects, ...) are not valid sitemap entries;
// only canonical, crawlable URLs belong here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://jehadurre.me/",
      lastModified: new Date("2026-12-20"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
