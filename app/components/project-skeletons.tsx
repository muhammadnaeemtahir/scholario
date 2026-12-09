export function ProjectListSkeleton() {
  return (
    <div
      className="grid gap-6 md:grid-cols-2"
      role="status"
      aria-label="Loading projects"
    >
      {[0, 1].map((item) => (
        <div
          key={item}
          className="animate-pulse space-y-3 rounded-lg border border-border bg-surface p-6 motion-reduce:animate-none"
        >
          <div className="h-3 w-24 rounded bg-border/60" />
          <div className="h-6 w-2/3 rounded bg-border/60" />
          <div className="h-4 w-full rounded bg-border/60" />
          <div className="h-4 w-5/6 rounded bg-border/60" />
        </div>
      ))}
      <span className="sr-only">Loading projects…</span>
    </div>
  );
}

export function ProjectSkeleton() {
  return (
    <div className="animate-pulse space-y-4 motion-reduce:animate-none" role="status" aria-label="Loading project">
      <div className="h-3 w-24 rounded bg-border/60" />
      <div className="h-8 w-3/4 rounded bg-border/60" />
      <div className="h-4 w-full rounded bg-border/60" />
      <div className="h-4 w-full rounded bg-border/60" />
      <div className="h-4 w-5/6 rounded bg-border/60" />
      <span className="sr-only">Loading project…</span>
    </div>
  );
}
