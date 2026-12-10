import type { Metadata } from "next";
import { Alert } from "flowbite-react";
import { PageHero } from "@/app/components/page-hero";
import { SectionHeading } from "@/app/components/section-heading";
import { SurfaceCard } from "@/app/components/surface-card";
import { certificates, type Certificate } from "@/lib/certifications";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Example credentials demonstrating the certifications layout. Replace the demo entries with your own.";

export const metadata: Metadata = createPageMetadata({
  title: "Certifications",
  description: pageDescription,
  path: "/certifications",
  keywords: ["certifications", "courses", "specializations", "credentials"],
});

// Both groups are derived from the single `certificates` source, so they keep
// the newest-first ordering already applied there.
const specializations = certificates.filter(
  (certificate) => certificate.credentialType === "Specialization"
);

const coursesAndCertifications = certificates.filter(
  (certificate) => certificate.credentialType !== "Specialization"
);

export default function CertificationsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero title="Certifications" description={pageDescription} />

      <div className="container-page py-12 space-y-16 lg:py-16">
        <Alert
          color="warning"
          role="note"
          className="border border-signal/40 border-l-4 bg-signal/10 text-ink dark:border-signal/40 dark:border-l-4 dark:bg-signal/10 dark:text-ink"
        >
          <span className="font-semibold">Demo data:</span> The credentials below
          are placeholder examples. They are not real certificates, courses, or
          verification records.
        </Alert>

        <section aria-labelledby="specializations-heading">
          <SectionHeading id="specializations-heading">
            Specializations
          </SectionHeading>

          <CertificateGrid certificates={specializations} />
        </section>

        <section aria-labelledby="courses-and-certifications-heading">
          <SectionHeading id="courses-and-certifications-heading">
            Courses &amp; Certifications
          </SectionHeading>

          <CertificateGrid certificates={coursesAndCertifications} />
        </section>
      </div>
    </main>
  );
}

function CertificateGrid({ certificates }: { certificates: Certificate[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((certificate) => (
        <li key={certificate.title} className="h-full">
          <CertificateCard certificate={certificate} />
        </li>
      ))}
    </ul>
  );
}

function CertificateCard({ certificate }: { certificate: Certificate }) {
  const { title, issuer, platform, year, verificationUrl, thumbnail } =
    certificate;

  const preview = thumbnail ? (
    // eslint-disable-next-line @next/next/no-img-element -- certificate thumbnail asset is supplied separately
    <img
      src={thumbnail}
      alt=""
      loading="lazy"
      className="aspect-[4/3] w-full object-cover"
    />
  ) : (
    <div className="flex aspect-[4/3] flex-col items-center justify-center bg-accent-soft bg-dot-grid p-6 text-center">
      <span className="meta-label">Certificate preview</span>
    </div>
  );

  return (
    <SurfaceCard className="h-full">
      <div className="flex h-full flex-col gap-4">
        {verificationUrl ? (
          <a
            href={verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Verify ${title} on ${platform} (opens in a new tab)`}
            className="block overflow-hidden rounded-lg border border-border transition-colors hover:border-accent"
          >
            {preview}
          </a>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border">
            {preview}
          </div>
        )}

        <h3 className="text-xl font-medium leading-snug text-ink">{title}</h3>

        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
          <dt className="text-muted">Issuer</dt>
          <dd className="font-medium text-ink">{issuer}</dd>
          <dt className="text-muted">Platform</dt>
          <dd className="font-medium text-ink">{platform}</dd>
          <dt className="text-muted">Year</dt>
          <dd className="font-medium text-ink">
            <time dateTime={String(year)}>{year}</time>
          </dd>
        </dl>

        {verificationUrl ? (
          <a
            href={verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-auto w-fit hover:no-underline"
          >
            Verify Certificate
            <span className="sr-only">
              : {title} on {platform} (opens in a new tab)
            </span>
          </a>
        ) : null}
      </div>
    </SurfaceCard>
  );
}
