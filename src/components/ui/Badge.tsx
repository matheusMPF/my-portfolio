import type { ComponentProps } from "react";

type BadgeVariant = "outline" | "soft" | "accent";

export type BadgeProps = ComponentProps<"span"> & {
  variant?: BadgeVariant;
};

const variantStyles: Record<BadgeVariant, string> = {
  outline: "border-border text-muted-foreground",
  soft: "border-transparent bg-foreground/[0.07] text-foreground",
  accent:
    "border-primary/40 bg-primary/10 text-primary before:size-1.5 before:rounded-full before:bg-current",
};

export function Badge({
  className = "",
  variant = "outline",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
}
