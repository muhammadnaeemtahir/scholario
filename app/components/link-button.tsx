"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { Button } from "flowbite-react";

type LinkButtonProps = {
  href: string;
  color?: ComponentProps<typeof Button>["color"];
  children: ReactNode;
};

export function LinkButton({ href, color, children }: LinkButtonProps) {
  return (
    <Button as={Link} href={href} color={color}>
      {children}
    </Button>
  );
}