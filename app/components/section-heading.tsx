import type { ReactNode } from "react";

export function SectionHeading({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <h2 id={id} className="mb-6 text-2xl font-semibold text-ink">
      {children}
    </h2>
  );
}
