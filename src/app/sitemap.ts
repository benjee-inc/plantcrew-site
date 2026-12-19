import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BRAND.liveUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BRAND.liveUrl}/quote/`, changeFrequency: "weekly", priority: 0.9 },
  ];
}
