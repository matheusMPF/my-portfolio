import type { ComponentProps } from "react";

import { Container } from "@/components/layout/Container";

export type SectionProps = ComponentProps<"section">;

export function Section({ children, className = "", ...props }: SectionProps) {
  return (
    <section className={`py-12 sm:py-16 ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
