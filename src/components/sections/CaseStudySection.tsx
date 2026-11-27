import type { CSSProperties, ReactNode } from "react";

import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { caseStudy } from "@/constants/case-study";

const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

/** Envolve os trechos destacados do texto com o grifo animado. */
function withMarks(text: string, marks: string[]): ReactNode[] {
  const pattern = new RegExp(`(${marks.join("|")})`);
  return text.split(pattern).map((part, index) =>
    marks.includes(part) ? (
      <mark className="mark bg-transparent text-inherit" key={index}>
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function CaseStudySection() {
  return (
    <Section
      className="relative isolate overflow-x-clip"
      id="case"
      label="Trabalho em destaque"
    >
      <span
        aria-hidden="true"
        className="backdrop-word top-16 right-0 hidden sm:block text-[clamp(6rem,17vw,14rem)] sm:top-20"
        data-reveal
      >
        {caseStudy.name}
      </span>

      <h3
        className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-normal tracking-[-0.02em] text-balance"
        data-reveal
      >
        {caseStudy.name},{" "}
        <span className="text-muted-foreground italic">{caseStudy.title}</span>
      </h3>

      <div className="mt-8 space-y-5 text-lg leading-8">
        <p className="text-muted-foreground" data-reveal style={stagger(1)}>
          {caseStudy.problem}
        </p>
        <p className="text-xl leading-9" data-reveal style={stagger(2)}>
          {withMarks(caseStudy.solution, caseStudy.highlights)}
        </p>
      </div>

      <h4 className="mt-14 font-serif text-2xl" data-reveal>
        O que eu fiz
      </h4>
      <ol className="mt-6 space-y-6 text-base leading-7 sm:text-[17px] sm:leading-8">
        {caseStudy.contributions.map((item, index) => (
          <li
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3"
            data-reveal
            key={item}
            style={stagger(index)}
          >
            <span
              aria-hidden="true"
              className="pop font-serif text-3xl leading-none text-primary italic"
            >
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
      <p
        className="mt-8 text-base leading-7 text-muted-foreground sm:text-[17px] sm:leading-8"
        data-reveal
      >
        {caseStudy.closing}
      </p>

      <div
        className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-sm sm:flex-row sm:items-center sm:justify-between"
        data-reveal
      >
        <p className="text-muted-foreground">
          <span className="sr-only">Tecnologias principais: </span>
          {caseStudy.stack.join(" · ")}
        </p>
        <a
          className="text-link inline-flex items-center gap-1.5 font-medium"
          data-ga-event="project_click"
          data-ga-label="Case: iDFC"
          href={caseStudy.url}
          rel="noreferrer"
          target="_blank"
        >
          Conhecer o iDFC
          <ArrowRightIcon className="nudge -rotate-45" size={15} />
        </a>
      </div>
    </Section>
  );
}
