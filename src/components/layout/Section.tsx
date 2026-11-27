import type { ComponentProps } from "react";

import { Container } from "@/components/layout/Container";

export type SectionProps = ComponentProps<"section"> & {
  /** Título curto exibido na coluna lateral (h2 da seção). */
  label?: string;
  /** Frase curta exibida sob o rótulo, na coluna lateral. */
  description?: string;
  /** Usa toda a largura da coluna de conteúdo (cartões lado a lado). */
  wide?: boolean;
};

/**
 * Seção editorial: rótulo à esquerda e conteúdo numa coluna de leitura.
 * Sem `label`, o conteúdo ocupa a largura toda (usado no topo).
 */
export function Section({
  children,
  className = "",
  label,
  description,
  wide = false,
  id,
  ...props
}: SectionProps) {
  const titleId = id ? `${id}-title` : undefined;

  return (
    <section
      aria-labelledby={label ? titleId : undefined}
      className={`py-16 sm:py-24 ${className}`}
      id={id}
      {...props}
    >
      <Container>
        {label ? (
          <>
            <div
              aria-hidden="true"
              className="h-px origin-left bg-border"
              data-reveal="rule"
            />
            <div className="grid gap-6 pt-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
              <div className="md:sticky md:top-24 md:self-start" data-reveal>
                <h2
                  className="font-serif text-lg text-muted-foreground italic"
                  id={titleId}
                >
                  {label}
                </h2>
                {description ? (
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                ) : null}
              </div>
              <div className={wide ? "min-w-0" : "max-w-3xl"}>{children}</div>
            </div>
          </>
        ) : (
          children
        )}
      </Container>
    </section>
  );
}
