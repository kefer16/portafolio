import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/metadata.data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
   const lastModified = new Date();
   return [
      { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
      { url: `${SITE_URL}/playlist`, lastModified, changeFrequency: "yearly", priority: 0.3 },
   ];
}
