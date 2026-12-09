"use client";

import { useEffect } from "react";

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1} className="container-page py-12 lg:py-16">
      <p className="meta-label">Error</p>

      <h1 className="mt-4 text-3xl font-medium text-ink md:text-4xl">
        Couldn&apos;t load this page
      </h1>

      <p className="mt-4 max-w-xl text-muted md:text-lg">
        Something went wrong while loading the blog content.
      </p>

      <button
        type="button"
        onClick={reset}
        className="btn btn-primary mt-8"
      >
        Try again
      </button>
    </main>
  );
}
