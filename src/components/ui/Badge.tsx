import type { ComponentProps } from "react";

export type BadgeProps = ComponentProps<"span">;

export function Badge({ className = "", ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-sm font-medium ${className}`}
      {...props}
    />
  );
}
