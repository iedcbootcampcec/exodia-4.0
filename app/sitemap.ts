import type { MetadataRoute } from "next";
import { siteConfig } from "@/app/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/campus-ambassadors"].map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}
