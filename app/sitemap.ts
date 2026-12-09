import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { getAllProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

const baseUrl = siteConfig.url;

const staticRoutes = [
  "",
  "/about",
  "/certifications",
  "/leadership",
  "/publications",
  "/videos",
  "/projects",
] as const;

function toEntry(
  path: string,
  lastModified?: string
): MetadataRoute.Sitemap[number] {
  return {
    url: `${baseUrl}${path}`,
    ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    getAllPosts(),
    getAllProjects(),
  ]);

  return [
    ...staticRoutes.map((path) => toEntry(path)),
    ...posts.map((post) => toEntry(`/blog/${post.slug}`, post.date)),
    ...projects.map((project) =>
      toEntry(`/projects/${project.slug}`, project.date)
    ),
  ];
}
