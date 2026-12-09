import Link from "next/link";
import { SurfaceCard } from "@/app/components/surface-card";
import { formatPostDate, type Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  const date = formatPostDate(post.date);

  return (
    <SurfaceCard className="group h-full transition-colors hover:border-accent/40 focus-within:border-accent/40">
      <div className="flex h-full flex-col gap-3">
        {date ? (
          <time dateTime={post.date} className="meta-label">
            {date}
          </time>
        ) : null}

        <h3 className="text-xl font-medium leading-snug">
          <Link
            href={`/blog/${post.slug}`}
            className="text-ink transition-colors group-hover:text-accent"
          >
            {post.title}
          </Link>
        </h3>

        {post.description ? (
          <p className="text-muted">{post.description}</p>
        ) : null}
      </div>
    </SurfaceCard>
  );
}
