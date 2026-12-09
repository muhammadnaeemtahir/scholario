import Link from "next/link";
import { Badge } from "flowbite-react";
import { SurfaceCard } from "@/app/components/surface-card";
import type { Project } from "@/lib/projects";

export function projectStatusClass(status: Project["status"]) {
  if (status === "Completed") {
    return "border border-accent/30 bg-accent-soft text-accent hover:bg-accent-soft dark:border-accent/30 dark:bg-accent-soft dark:text-accent dark:hover:bg-accent-soft";
  }

  if (status === "In progress") {
    return "border border-signal/30 bg-signal/10 text-signal hover:bg-signal/10 dark:border-signal/30 dark:bg-signal/10 dark:text-signal dark:hover:bg-signal/10";
  }

  return "border border-border bg-surface text-muted hover:bg-surface dark:border-border dark:bg-surface dark:text-muted dark:hover:bg-surface";
}

export function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl);

  return (
    <SurfaceCard className="group h-full transition-colors hover:border-accent/40 focus-within:border-accent/40">
      <div className="flex h-full flex-col gap-4">
        {project.category || project.status ? (
          <div className="flex flex-wrap items-center gap-3">
            {project.category ? (
              <span className="meta-label">{project.category}</span>
            ) : null}
            {project.status ? (
              <Badge className={projectStatusClass(project.status)}>
                {project.status}
              </Badge>
            ) : null}
          </div>
        ) : null}

        <h3 className="text-xl font-medium leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            className="text-ink transition-colors group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        {project.description ? (
          <p className="text-muted">{project.description}</p>
        ) : null}

        {project.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Technology tags">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-border bg-paper/60 px-2 py-0.5 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {hasLinks ? (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                GitHub
                <span className="sr-only">
                  : {project.title} repository (opens in a new tab)
                </span>
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                Live demo
                <span className="sr-only">
                  : {project.title} live demo (opens in a new tab)
                </span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </SurfaceCard>
  );
}
