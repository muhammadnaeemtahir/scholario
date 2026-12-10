import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

// Absolute URL for a site path, shared by canonical tags and the sitemap so a
// route has exactly one public URL. Mirrors Next.js canonical resolution: the
// root path resolves to the bare origin.
export function absoluteUrl(path = "/") {
  const url = new URL(path, siteConfig.url);

  return url.pathname === "/" && !url.search ? url.origin : url.toString();
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  // `absoluteTitle` skips the root title template, for the homepage whose title
  // is already the full site title.
  absoluteTitle?: boolean;
  type?: "website" | "article";
  keywords?: string[];
  publishedTime?: string;
  authors?: string[];
};

// Builds metadata for a public route. Every page gets its own canonical URL and
// its own Open Graph/Twitter values: Next.js merges metadata shallowly, so a page
// that only sets `title`/`description` would inherit the site-level
// `og:title`/`og:description` from the root layout.
export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  keywords = [],
  publishedTime,
  authors = [],
}: PageMetadataOptions): Metadata {
  const openGraph: Metadata["openGraph"] =
    type === "article"
      ? {
          type: "article",
          title,
          description,
          url: path,
          siteName: siteConfig.name,
          locale: siteConfig.locale,
          ...(publishedTime ? { publishedTime } : {}),
          ...(authors.length > 0 ? { authors } : {}),
          ...(keywords.length > 0 ? { tags: keywords } : {}),
        }
      : {
          type: "website",
          title,
          description,
          url: path,
          siteName: siteConfig.name,
          locale: siteConfig.locale,
        };

  const mergedKeywords = [...new Set([...siteConfig.keywords, ...keywords])];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: mergedKeywords,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
