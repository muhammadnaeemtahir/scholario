import type { ReactNode } from "react";
import Link from "next/link";

export function BackLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-accent"
    >
      {children}
    </Link>
  );
}
