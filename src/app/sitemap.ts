import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/enquiry`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
