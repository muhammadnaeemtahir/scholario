export function PostListSkeleton() {
  return (
    <div
      className="grid gap-6 grid-cols-1"
      role="status"
      aria-label="Loading posts"
    >
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="animate-pulse space-y-3 rounded-lg border border-border bg-surface p-6 motion-reduce:animate-none"
        >
          <div className="h-3 w-24 rounded bg-border/60" />
          <div className="h-6 w-2/3 rounded bg-border/60" />
          <div className="h-4 w-full rounded bg-border/60" />
        </div>
      ))}
      <span className="sr-only">Loading posts…</span>
    </div>
  );
}

export function PostSkeleton() {
  return (
    <div
      className="animate-pulse space-y-4 motion-reduce:animate-none"
      role="status"
      aria-label="Loading post"
    >
      <div className="h-4 w-28 rounded bg-border/60" />
      <div className="h-4 w-full rounded bg-border/60" />
      <div className="h-4 w-full rounded bg-border/60" />
      <div className="h-4 w-5/6 rounded bg-border/60" />
      <div className="h-4 w-3/4 rounded bg-border/60" />
      <span className="sr-only">Loading post…</span>
    </div>
  );
}
