import type { ComponentProps } from "react";

export type CardProps = ComponentProps<"article">;

export function Card({ className = "", ...props }: CardProps) {
  return (
    <article className={`rounded-lg border p-6 ${className}`} {...props} />
  );
}
