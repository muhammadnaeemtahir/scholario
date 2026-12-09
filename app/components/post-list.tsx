import type { Post } from "@/lib/posts";
import { PostCard } from "@/app/components/post-card";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="grid gap-6 grid-cols-1">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
