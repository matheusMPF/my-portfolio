import Image from "next/image";
import type { CSSProperties } from "react";

import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { experiences } from "@/constants/experiences";

export function ExperienceSection() {
  return (
    <Section
      description="Do suporte técnico à engenharia de software em um time de produto."
      id="experiencia"
      label="Experiência"
    >
      <div className="relative" data-reveal="group">
        <span aria-hidden="true" className="timeline-line" />
        <ol className="relative flex flex-col gap-5">
          {experiences.map((experience, index) => (
            <li
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 sm:gap-5"
              data-reveal="side"
              key={experience.company}
              style={{ "--i": index } as CSSProperties}
            >
              <span className="pop relative size-12 overflow-hidden rounded-xl border border-border bg-white ring-4 ring-background">
                <Image
                  alt={experience.logoAlt}
                  className="object-contain p-1"
                  fill
                  sizes="48px"
                  src={experience.logo}
                />
              </span>

              <article
                className={`lift rounded-xl border bg-card p-5 sm:p-6 ${
                  experience.current ? "border-primary/40" : "border-border"
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {experience.period}
                  </span>
                  {experience.current ? (
                    <Badge variant="accent">Atual</Badge>
                  ) : null}
                </div>

                <h3 className="mt-3 font-serif text-xl leading-tight sm:text-2xl">
                  {experience.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {experience.company}
                </p>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {experience.description}
                </p>

                {experience.highlights ? (
                  <ul className="mt-4 space-y-1.5 border-t border-border pt-4 leading-7">
                    {experience.highlights.map((highlight) => (
                      <li className="flex gap-3" key={highlight}>
                        <span
                          aria-hidden="true"
                          className="mt-[0.85em] h-px w-3 shrink-0 bg-primary"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
