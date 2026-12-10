// Replace these example values when creating a site from the starter. The URL
// is the canonical origin: metadata, the sitemap, and robots all derive from it.
export const siteConfig = {
  name: "Scholario",
  title: "Scholario — Academic Portfolio Starter",
  description:
    "A reusable Next.js starter for an academic and technical portfolio.",
  url: "https://scholario-portfolio.vercel.app",
  locale: "en_US",
  // Default keywords for the starter itself. Pages and content append their own.
  keywords: [
    "academic portfolio",
    "technical portfolio",
    "research portfolio",
    "Next.js portfolio starter",
    "Markdown blog",
    "project case studies",
  ],
  profiles: [
    { label: "GitHub", href: "https://github.com/muhammadnaeemtahir/scholario" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammadnaeemtahir/" },
  ],
} as const;
