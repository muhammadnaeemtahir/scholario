import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { formatDate, renderMarkdown } from "@/lib/content-utils";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { BackLink } from "@/app/components/back-link";
import { PostSkeleton } from "@/app/components/blog-skeletons";
import { ProseContent } from "@/app/components/prose-content";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const { title, date, description, tags, author } = post.metadata;

  // The canonical URL always uses the resolved slug, so a filename alias never
  // becomes a second indexable URL for the same post.
  return createPageMetadata({
    title,
    description: description ?? siteConfig.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: date,
    keywords: tags ?? [],
    authors: author ? [author] : [],
  });
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="container-page max-w-3xl py-12 lg:py-16">
        <Suspense fallback={<PostSkeleton />}>
          <Post params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function Post({
  params,
}: {
  params: PageProps<"/blog/[slug]">["params"];
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const title = String(post.metadata.title ?? "");
  const contentHtml = await renderMarkdown(post.content, title);
  const date = formatDate(post.metadata.date);
  const description =
    typeof post.metadata.description === "string"
      ? post.metadata.description
      : null;
  const author =
    typeof post.metadata.author === "string" && post.metadata.author.trim()
      ? post.metadata.author
      : null;
  const tags = Array.isArray(post.metadata.tags)
    ? post.metadata.tags.map(String)
    : [];

  return (
    <>
      <BackLink href="/">← Back to home</BackLink>

      <article className="mt-6">
        <header>
          <h1 className="text-3xl font-medium text-ink md:text-4xl">
            {title}
          </h1>

          {date ? (
            <time
              dateTime={String(post.metadata.date)}
              className="meta-label mt-4 block"
            >
              {date}
            </time>
          ) : null}

          {description ? (
            <p className="mt-4 max-w-2xl text-muted md:text-lg">{description}</p>
          ) : null}

          {author ? (
            <p className="mt-3 text-sm text-muted">By {author}</p>
          ) : null}

          {tags.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-border bg-paper/60 px-2 py-0.5 text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        <ProseContent html={contentHtml} />
      </article>
    </>
  );
}