import type { MetadataRoute } from "next";
import { PUBLICATION } from "@/lib/beacon";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(PUBLICATION.publishedIso),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
