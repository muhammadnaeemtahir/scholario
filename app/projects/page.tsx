import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllProjects } from "@/lib/projects";
import { PageHero } from "@/app/components/page-hero";
import { ProjectCard } from "@/app/components/project-card";
import { ProjectListSkeleton } from "@/app/components/project-skeletons";
import { SectionHeading } from "@/app/components/section-heading";
import { SurfaceCard } from "@/app/components/surface-card";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Example project case studies demonstrating reproducible technical detail.";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description: pageDescription,
  path: "/projects",
  keywords: ["projects", "case studies", "technical writing"],
});

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero title="Projects" description={pageDescription} />

      <div className="container-page py-12 lg:py-16">
        <SectionHeading>Example projects</SectionHeading>

        <Suspense fallback={<ProjectListSkeleton />}>
          <Projects />
        </Suspense>
      </div>
    </main>
  );
}

async function Projects() {
  const projects = await getAllProjects();

  if (projects.length === 0) {
    return (
      <SurfaceCard>
        <h3 className="text-xl font-medium leading-snug text-ink">
          No projects yet
        </h3>
        <p className="text-muted">
          Project case studies will appear here once they are published.
        </p>
      </SurfaceCard>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
