import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Badge } from "flowbite-react";
import { formatDate, renderMarkdown } from "@/lib/content-utils";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { BackLink } from "@/app/components/back-link";
import { projectStatusClass } from "@/app/components/project-card";
import { ProjectSkeleton } from "@/app/components/project-skeletons";
import { ProseContent } from "@/app/components/prose-content";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  // `project.slug` is the resolved canonical slug, so a filename alias resolves
  // to the same canonical URL instead of creating a duplicate one.
  return createPageMetadata({
    title: project.title,
    description: project.description ?? siteConfig.description,
    path: `/projects/${project.slug}`,
    keywords: project.category
      ? [project.category, ...project.tags]
      : project.tags,
  });
}

export default function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="container-page max-w-3xl py-12 lg:py-16">
        <Suspense fallback={<ProjectSkeleton />}>
          <Project params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function Project({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const contentHtml = await renderMarkdown(project.content, project.title);
  const date = formatDate(project.date);
  const hasLinks = Boolean(project.repoUrl || project.demoUrl);

  return (
    <>
      <BackLink href="/projects">← Back to projects</BackLink>

      <article className="mt-6">
        <header>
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

          <h1 className="mt-3 text-3xl font-medium text-ink md:text-4xl">
            {project.title}
          </h1>

          {date ? (
            <time
              dateTime={String(project.date)}
              className="meta-label mt-4 block"
            >
              {date}
            </time>
          ) : null}

          {project.description ? (
            <p className="mt-4 max-w-2xl text-muted md:text-lg">
              {project.description}
            </p>
          ) : null}

          {hasLinks ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn hover:no-underline"
                >
                  View repository
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary hover:no-underline"
                >
                  Live demo
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        <ProseContent html={contentHtml} />
      </article>
    </>
  );
}
