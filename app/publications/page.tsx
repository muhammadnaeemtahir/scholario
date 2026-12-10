import type { Metadata } from "next";
import { Alert, Badge } from "flowbite-react";
import { PageHero } from "@/app/components/page-hero";
import { SectionHeading } from "@/app/components/section-heading";
import { SurfaceCard } from "@/app/components/surface-card";
import { publications, type Publication } from "@/lib/publications";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Example research entries demonstrating the publications layout. No real papers or conference contributions are included.";

export const metadata: Metadata = createPageMetadata({
  title: "Publications & Scientific Work",
  description: pageDescription,
  path: "/publications",
  keywords: ["publications", "research work", "scientific writing"],
});

// The dummy label is intentionally verbose and applied to every sample entry, so
// a placeholder can never read as a real citation.
const sampleLabel = "Dummy Example — Not a Real Publication";

const signalBadgeClass =
  "border border-signal/40 bg-signal/10 text-signal hover:bg-signal/10 dark:border-signal/40 dark:bg-signal/10 dark:text-signal dark:hover:bg-signal/10";

export default function PublicationsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero
        title="Publications & Scientific Work"
        description={pageDescription}
      />

      <div className="container-page py-12 space-y-12 lg:py-16">
        {/* `role="note"` replaces Flowbite's default `alert` role: this is static
            context for the list below, not a transient notification. */}
        <Alert
          color="warning"
          role="note"
          className="border border-signal/40 border-l-4 bg-signal/10 text-ink dark:border-signal/40 dark:border-l-4 dark:bg-signal/10 dark:text-ink"
        >
          <span className="font-semibold">Disclaimer:</span> The research
          entries currently displayed on this page are dummy examples included
          to demonstrate the page layout. They are not actual publications,
          accepted papers, or conference presentations.
        </Alert>

        <section aria-labelledby="scientific-work-heading">
          <SectionHeading id="scientific-work-heading">
            Scientific work
          </SectionHeading>

          {publications.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="grid gap-6">
              {publications.map((publication) => (
                <li key={publication.id}>
                  <PublicationCard publication={publication} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

function PublicationCard({ publication }: { publication: Publication }) {
  const {
    title,
    workType,
    description,
    status,
    isSample,
    authors,
    venue,
    date,
    links,
  } = publication;

  return (
    <SurfaceCard className="h-full">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {isSample ? (
            <Badge className={signalBadgeClass}>{sampleLabel}</Badge>
          ) : null}
          <span className="meta-label">{workType}</span>
        </div>

        <h3 className="text-xl font-medium leading-snug text-ink">{title}</h3>

        <p className="text-muted">{description}</p>

        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
          <dt className="text-muted">Status</dt>
          <dd className="font-medium text-ink">{status}</dd>

          {authors?.length ? (
            <>
              <dt className="text-muted">Authors</dt>
              <dd className="font-medium text-ink">{authors.join(", ")}</dd>
            </>
          ) : null}

          {venue ? (
            <>
              <dt className="text-muted">Venue</dt>
              <dd className="font-medium text-ink">{venue}</dd>
            </>
          ) : null}

          {date ? (
            <>
              <dt className="text-muted">Date</dt>
              <dd className="font-medium text-ink">{date}</dd>
            </>
          ) : null}
        </dl>

        {links?.length ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
            {links.map((link) => (
              <a
                key={`${link.href}-${link.label}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                {link.label}
                <span className="sr-only">
                  : {title} ({link.label}) opens in a new tab
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </SurfaceCard>
  );
}

function EmptyState() {
  return (
    <SurfaceCard>
      <h3 className="text-xl font-medium leading-snug text-ink">
        No entries yet
      </h3>
      <p className="text-muted">
        Research work will appear here once it is ready to share.
      </p>
    </SurfaceCard>
  );
}
