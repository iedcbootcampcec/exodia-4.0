import type { MetadataRoute } from "next";
import { ambassadorOnly } from "@/app/lib/launch-mode";
import { siteConfig } from "@/app/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ambassadorOnly
    ? ["/campus-ambassadors"]
    : ["/", "/campus-ambassadors"];
  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}
