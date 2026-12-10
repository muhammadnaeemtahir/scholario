import type { Metadata } from "next";
import { Alert } from "flowbite-react";
import { PageHero } from "@/app/components/page-hero";
import { SectionHeading } from "@/app/components/section-heading";
import { SurfaceCard } from "@/app/components/surface-card";
import {
  leadershipEntries,
  leadershipSections,
  type LeadershipEntry,
} from "@/lib/leadership";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Example leadership, volunteering, and participation entries demonstrating this page's layout.";

export const metadata: Metadata = createPageMetadata({
  title: "Leadership & Engagement",
  description: pageDescription,
  path: "/leadership",
  keywords: ["leadership", "volunteering", "community engagement"],
});

// Sections without entries are dropped, so no empty headings are rendered.
const sections = leadershipSections
  .map((title) => ({
    title,
    entries: leadershipEntries.filter((entry) => entry.section === title),
  }))
  .filter((section) => section.entries.length > 0);

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function machineDate(value: string) {
  if (/^\d{4}$/.test(value)) {
    return value;
  }

  const monthYear = /^([A-Z][a-z]+) (\d{4})$/.exec(value);

  if (monthYear) {
    const month = months.indexOf(monthYear[1]) + 1;

    if (month > 0) {
      return `${monthYear[2]}-${String(month).padStart(2, "0")}`;
    }
  }

  return null;
}

function sectionId(title: string) {
  return `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;
}

export default function LeadershipPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero title="Leadership & Engagement" description={pageDescription} />

      <div className="container-page py-12 space-y-16 lg:py-16">
        <Alert
          color="warning"
          role="note"
          className="border border-signal/40 border-l-4 bg-signal/10 text-ink dark:border-signal/40 dark:border-l-4 dark:bg-signal/10 dark:text-ink"
        >
          <span className="font-semibold">Demo data:</span> These entries are
          placeholders for layout review. They do not describe real roles,
          awards, or programs.
        </Alert>

        {sections.map(({ title, entries }) => (
          <section key={title} aria-labelledby={sectionId(title)}>
            <SectionHeading id={sectionId(title)}>{title}</SectionHeading>

            <ul className="grid gap-4">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <LeadershipCard entry={entry} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

function LeadershipCard({ entry }: { entry: LeadershipEntry }) {
  const {
    title,
    organization,
    highlightLabel,
    highlight,
    type,
    date,
    notes,
    verificationUrl,
  } = entry;

  // Year/month entries get a machine-readable value; date ranges stay textual
  // because `<time dateTime>` has no valid interval form.
  const dateTime = machineDate(date);

  return (
    <SurfaceCard className="h-full">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="flex max-w-3xl flex-col gap-3">
          {dateTime ? (
            <time dateTime={dateTime} className="meta-label">
              {date}
            </time>
          ) : (
            <span className="meta-label">{date}</span>
          )}

          <h3 className="text-xl font-medium leading-snug text-ink">{title}</h3>

          {organization ? (
            <p className="text-muted">{organization}</p>
          ) : null}

          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
            <dt className="text-muted">{highlightLabel}</dt>
            <dd className="font-medium text-ink">{highlight}</dd>
            {type ? (
              <>
                <dt className="text-muted">Type</dt>
                <dd className="font-medium text-ink">{type}</dd>
              </>
            ) : null}
          </dl>

          {notes?.map((note) => (
            <p key={note} className="text-sm leading-relaxed text-muted">
              {note}
            </p>
          ))}
        </div>

        {verificationUrl ? (
          <a
            href={verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-fit shrink-0 hover:no-underline"
          >
            View verification
            <span className="sr-only">
              : {title} (opens in a new tab)
            </span>
          </a>
        ) : null}
      </div>
    </SurfaceCard>
  );
}
