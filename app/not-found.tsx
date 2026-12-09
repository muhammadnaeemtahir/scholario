import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="container-page py-12 lg:py-16">
      <p className="meta-label">Error 404</p>

      <h1 className="mt-4 max-w-2xl text-3xl font-medium text-ink md:text-4xl">
        Page not found
      </h1>

      <p className="mt-4 max-w-xl text-muted md:text-lg">
        The page you are looking for does not exist or has moved. Head back home
        to keep browsing.
      </p>

      <Link href="/" className="btn mt-8 w-fit hover:no-underline">
        Back to home
      </Link>
    </main>
  );
}
