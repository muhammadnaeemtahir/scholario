import type { ComponentProps } from "react";
import { Card } from "flowbite-react";

const surfaceCardClasses =
  "border-border bg-surface shadow-none dark:border-border dark:bg-surface";

// Flowbite centers card content vertically; editorial cards keep it anchored to
// the top so mixed-height grid rows stay aligned.
const surfaceCardTheme = {
  root: { children: "flex h-full flex-col justify-start gap-4 p-6" },
};

// Shared Flowbite Card shell: token surface, hairline border, no shadow.
export function SurfaceCard({
  className,
  ...props
}: ComponentProps<typeof Card>) {
  return (
    <Card
      theme={surfaceCardTheme}
      className={
        className ? `${surfaceCardClasses} ${className}` : surfaceCardClasses
      }
      {...props}
    />
  );
}
