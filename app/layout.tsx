import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { ThemeModeScript } from "flowbite-react";
import "./globals.css";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { SkipLink } from "./components/skip-link";
import { siteConfig } from "@/lib/site";
import { ThemeInit } from "../.flowbite-react/init";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

// Site-wide defaults. Canonical URLs and page-specific Open Graph/Twitter values
// are set per route with `createPageMetadata` (lib/seo.ts), because nested
// metadata is merged shallowly and would otherwise inherit these defaults.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  verification: {
    google: "NGmeSx4iE4M1ndu1GllbXpv1APM1vAPBhC576Dsa8J8",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

// Matches the `paper` token so mobile browser chrome follows the page canvas.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1110" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var k="flowbite-theme-mode";if(localStorage.getItem(k)==="auto")localStorage.setItem(k,"light")}catch(e){}`,
          }}
        />
        <ThemeModeScript defaultMode="light" />
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <ThemeInit />
        <SkipLink />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
