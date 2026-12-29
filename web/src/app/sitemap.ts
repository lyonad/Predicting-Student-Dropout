import type { MetadataRoute } from "next";
import { getSiteUrl, PUBLICATION } from "@/lib/beacon";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${getSiteUrl()}/`,
      lastModified: new Date(PUBLICATION.publishedIso),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
