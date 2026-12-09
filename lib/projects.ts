import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import {
  assertUniqueContentIdentities,
  normalizeDate,
  stringArrayField,
  stringField,
} from "./content-utils";

const projectsDirectory = path.join(process.cwd(), "content/projects");

export type ProjectStatus = "Completed" | "In progress" | "Archived";

export type Project = {
  slug: string;
  title: string;
  description?: string;
  category?: string;
  tags: string[];
  status?: ProjectStatus;
  featured: boolean;
  repoUrl?: string;
  demoUrl?: string;
  date?: string;
  coverImage?: string;
};

export type ProjectDetail = Project & {
  content: string;
};

type ProjectMetadata = {
  [key: string]: unknown;
};

type ParsedProject = {
  fileName: string;
  slug: string;
  metadata: ProjectMetadata;
  content: string;
};

function toStatus(value: unknown): ProjectStatus | undefined {
  const status = stringField(value);

  return status === "Completed" ||
    status === "In progress" ||
    status === "Archived"
    ? status
    : undefined;
}

function toProject({ fileName, slug, metadata }: ParsedProject): Project {
  const title = stringField(metadata.title);

  if (!title) {
    throw new Error(`content/projects/${fileName}.md: "title" is required`);
  }

  return {
    slug,
    title,
    description: stringField(metadata.description),
    category: stringField(metadata.category),
    tags: stringArrayField(metadata.tags) ?? [],
    status: toStatus(metadata.status),
    featured: metadata.featured === true,
    repoUrl: stringField(metadata.repoUrl),
    demoUrl: stringField(metadata.demoUrl),
    date: normalizeDate(metadata.date) ?? undefined,
    coverImage: stringField(metadata.coverImage),
  };
}

async function listMarkdownFiles() {
  const files = await readdir(projectsDirectory);
  return files.filter((file) => file.endsWith(".md"));
}

async function parseProject(file: string): Promise<ParsedProject> {
  const raw = await readFile(path.join(projectsDirectory, file), "utf8");
  const { data, content } = matter(raw);
  const fileName = file.replace(/\.md$/, "");
  const metadata: ProjectMetadata = data;

  return {
    fileName,
    slug: stringField(data.slug) ?? fileName,
    metadata,
    content,
  };
}

// Memoised per render request so detail metadata and page content share one
// filesystem pass. Request-scoped only, so content never goes stale.
const readAllProjects = cache(async () => {
  const files = await listMarkdownFiles();
  const projects = await Promise.all(files.map(parseProject));

  assertUniqueContentIdentities("content/projects", projects);

  return projects;
});

function compareProjects(a: Project, b: Project) {
  if (a.featured !== b.featured) {
    return a.featured ? -1 : 1;
  }

  const byDate = (b.date ?? "").localeCompare(a.date ?? "");

  if (byDate !== 0) {
    return byDate;
  }

  return a.title.localeCompare(b.title);
}

export async function getAllProjects(): Promise<Project[]> {
  const projects = await readAllProjects();
  return projects.map(toProject).sort(compareProjects);
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDetail | null> {
  const projects = await readAllProjects();
  const match = projects.find(
    (project) => project.slug === slug || project.fileName === slug
  );

  if (!match) {
    return null;
  }

  return { ...toProject(match), content: match.content };
}
