import type { Metadata } from "next";
import { Alert, Badge } from "flowbite-react";
import { PageHero } from "@/app/components/page-hero";
import { SectionHeading } from "@/app/components/section-heading";
import { SurfaceCard } from "@/app/components/surface-card";
import { videos, type Video } from "./videos";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Sample video entries used to demonstrate the video gallery layout.";

export const metadata: Metadata = createPageMetadata({
  title: "Videos",
  description: pageDescription,
  path: "/videos",
  keywords: ["videos", "talks", "video gallery"],
});

function watchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

function embedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

function thumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

const accentBadgeClass =
  "border border-accent/30 bg-accent-soft text-accent hover:bg-accent-soft dark:border-accent/30 dark:bg-accent-soft dark:text-accent dark:hover:bg-accent-soft";

const signalBadgeClass =
  "border border-signal/30 bg-signal/10 text-ink hover:bg-signal/10 dark:border-signal/30 dark:bg-signal/10 dark:text-signal dark:hover:bg-signal/10";

function VideoBadges({ video }: { video: Video }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge color="info" className={accentBadgeClass}>
        {video.category}
      </Badge>
      {video.isSample ? (
        <Badge color="warning" className={signalBadgeClass}>
          Sample
        </Badge>
      ) : null}
    </div>
  );
}

function VideoCard({ video }: { video: Video }) {
  return (
    <SurfaceCard className="h-full">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-accent-soft">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, loaded directly by the browser */}
        <img
          src={thumbnailUrl(video.id)}
          alt=""
          width={480}
          height={360}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-3">
        <VideoBadges video={video} />

        <h3 className="text-xl font-medium leading-snug text-ink">
          {video.title}
        </h3>

        <p className="text-muted">{video.description}</p>

        <p className="text-sm text-muted">From {video.channel}</p>

        <a
          href={watchUrl(video.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex text-sm font-medium text-accent hover:underline"
        >
          Watch on YouTube
          <span className="sr-only">
            : {video.title} (opens in a new tab)
          </span>
        </a>
      </div>
    </SurfaceCard>
  );
}

function EmptyState() {
  return (
    <SurfaceCard>
      <h2 className="text-xl font-medium leading-snug text-ink">
        No videos yet
      </h2>
      <p className="text-muted">
        Videos will appear here once they are added. Check back soon.
      </p>
    </SurfaceCard>
  );
}

export default function VideosPage() {
  const featured = videos.find((video) => video.featured) ?? videos.at(0);
  // Exclude the featured record itself rather than every record sharing its id,
  // so a reused id can never silently drop another entry.
  const gallery = featured
    ? videos.filter((video) => video !== featured)
    : [];

  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero title="Videos" description={pageDescription} />

      <div>
        <div className="container-page py-12 space-y-16 lg:py-16">
          {videos.some((video) => video.isSample) ? (
            <Alert
              color="info"
              className="border border-border bg-accent-soft text-ink dark:border-border dark:bg-accent-soft dark:text-ink"
            >
              <span className="font-medium">Temporary examples.</span> These
              videos are public YouTube content used as placeholders for layout
              demonstration. They are not part of this project.
            </Alert>
          ) : null}

          {!featured ? (
            <EmptyState />
          ) : (
            <>
              <section aria-labelledby="featured-heading">
                <SectionHeading id="featured-heading">
                  Featured video
                </SectionHeading>

                <SurfaceCard>
                  <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-accent-soft">
                      <iframe
                        src={embedUrl(featured.id)}
                        title={featured.title}
                        loading="lazy"
                        className="h-full w-full"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>

                    <div className="flex flex-col gap-3">
                      <VideoBadges video={featured} />

                      <h3 className="text-xl font-medium leading-snug text-ink">
                        {featured.title}
                      </h3>

                      <p className="text-muted">{featured.description}</p>

                      <p className="text-sm text-muted">
                        From {featured.channel}
                      </p>

                      <a
                        href={watchUrl(featured.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex text-sm font-medium text-accent hover:underline"
                      >
                        Watch on YouTube
                        <span className="sr-only">
                          : {featured.title} (opens in a new tab)
                        </span>
                      </a>
                    </div>
                  </div>
                </SurfaceCard>
              </section>

              <section aria-labelledby="gallery-heading">
                <SectionHeading id="gallery-heading">
                  Video gallery
                </SectionHeading>

                {gallery.length === 0 ? (
                  <p className="text-muted">
                    No additional videos yet.
                  </p>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {gallery.map((video) => (
                      <VideoCard key={video.id} video={video} />
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}