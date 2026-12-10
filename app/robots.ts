import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

// Every public route is indexable; there are no private or non-indexable paths to
// disallow, and blocking `/_next/` would stop crawlers from rendering the pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
