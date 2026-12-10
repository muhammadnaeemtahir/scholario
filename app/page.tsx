import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PageHero } from "@/app/components/page-hero";
import { PostList } from "@/app/components/post-list";
import { PostListSkeleton } from "@/app/components/blog-skeletons";
import { SectionHeading } from "@/app/components/section-heading";
import { SurfaceCard } from "@/app/components/surface-card";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

// The homepage is the blog listing, so its title stays the full site title
// instead of taking the `| Scholario` suffix twice.
export const metadata: Metadata = createPageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero
        title={siteConfig.name}
        description={siteConfig.description}
      />

      <section aria-label="Profiles">
        <div className="container-page">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-border pb-8 text-sm md:pb-10">
            {siteConfig.profiles.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="latest-writing-heading">
        <div className="container-page py-12 lg:py-16">
          <SectionHeading id="latest-writing-heading">
            Latest writing
          </SectionHeading>

          <Suspense fallback={<PostListSkeleton />}>
            <LatestPosts />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

async function LatestPosts() {
  const posts = await getAllPosts();

  if (posts.length === 0) {
    return (
      <SurfaceCard>
        <h3 className="text-xl font-medium leading-snug text-ink">
          No posts published yet
        </h3>
        <p className="text-muted">Check back soon.</p>
      </SurfaceCard>
    );
  }

  return (
    <PostList posts={posts} />
  );
}
