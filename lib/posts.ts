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

// The blog-flavoured name stays available for existing consumers; the
// implementation is shared and lives in the neutral content utilities.
export { formatDate as formatPostDate } from "./content-utils";

const postsDirectory = path.join(process.cwd(), "content/blog");

export type Post = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
};

export type PostMeta = {
  slug?: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  author?: string;
};

export type PostDetail = {
  slug: string;
  metadata: PostMeta;
  content: string;
};

type ParsedPost = {
  fileName: string;
  slug: string;
  metadata: PostMeta;
  content: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function listMarkdownFiles() {
  const files = await readdir(postsDirectory);
  return files.filter((file) => file.endsWith(".md"));
}

async function parsePost(file: string): Promise<ParsedPost> {
  const raw = await readFile(path.join(postsDirectory, file), "utf8");
  const { data, content } = matter(raw);
  const fileName = file.replace(/\.md$/, "");

  const title = stringField(data.title);

  if (!title) {
    throw new Error(`content/blog/${file}: "title" is required`);
  }

  const date = normalizeDate(data.date);

  if (!date) {
    throw new Error(
      `content/blog/${file}: "date" is required as a valid YYYY-MM-DD value`
    );
  }

  const metadata: PostMeta = {
    title,
    date,
    slug: stringField(data.slug),
    description: stringField(data.description),
    tags: stringArrayField(data.tags),
    author: stringField(data.author),
  };

  return {
    fileName,
    slug: metadata.slug ?? (slugify(title) || fileName),
    metadata,
    content,
  };
}

// Memoised per render request: detail pages read the collection more than once
// (metadata, navigation, and content). React's cache is request-scoped, so no
// stale content persists across requests.
const readAllPosts = cache(async () => {
  const files = await listMarkdownFiles();
  const posts = await Promise.all(files.map(parsePost));

  assertUniqueContentIdentities("content/blog", posts);

  return posts;
});

export async function getAllPosts(): Promise<Post[]> {
  const posts = await readAllPosts();

  return posts
    .map(({ slug, metadata }) => ({
      slug,
      title: metadata.title,
      date: metadata.date,
      description: metadata.description,
      tags: metadata.tags,
    }))
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
    );
}

async function findPost(slug: string) {
  const posts = await readAllPosts();
  return (
    posts.find((post) => post.slug === slug || post.fileName === slug) ?? null
  );
}

export async function getPostBySlug(
  slug: string
): Promise<PostDetail | null> {
  const post = await findPost(slug);

  if (!post) {
    return null;
  }

  return {
    slug: post.slug,
    metadata: post.metadata,
    content: post.content,
  };
}
