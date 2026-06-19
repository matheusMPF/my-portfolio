import Image from "next/image";

import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { experiences } from "@/constants/experiences";

const linkedinUrl =
  "https://www.linkedin.com/in/matheus-magalh%C3%A3es-311560277/";

export function ExperienceSection() {
  return (
    <Section
      aria-labelledby="experience-title"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
      id="experiencia"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(240px,0.65fr)_minmax(0,1.35fr)] lg:gap-20">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">
            <span>04</span>
            <span aria-hidden="true">/</span>
            <span>Experiência</span>
          </div>
          <h2
            className="max-w-sm text-3xl leading-tight font-bold tracking-[-0.035em] text-foreground sm:text-4xl"
            id="experience-title"
          >
            Uma trajetória construída com cuidado.
          </h2>
        </div>

        <ol className="flex flex-col">
          {experiences.map((experience) => (
            <li className="border-b border-border last:border-b-0" key={experience.number}>
              <a
                aria-label={`Ver experiência na ${experience.company} no LinkedIn`}
                className="group grid grid-cols-[3.5rem_minmax(0,1fr)_auto] gap-4 px-3 py-8 transition-[background-color,padding] duration-300 ease-out hover:bg-card/70 focus-visible:bg-card/70 focus-visible:outline-2 focus-visible:outline-primary sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:gap-6 sm:px-5 sm:py-9 lg:hover:px-7"
                data-ga-event="experience_click"
                data-ga-label={experience.company}
                href={linkedinUrl}
                rel="noreferrer"
                target="_blank"
              >
                <span className="relative size-14 overflow-hidden rounded-xl border border-border bg-white shadow-sm sm:size-18">
                  <Image
                    alt={experience.logoAlt}
                    className="object-contain p-1.5"
                    fill
                    sizes="72px"
                    src={experience.logo}
                  />
                </span>

                <span className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-muted-foreground">
                    {experience.period ?? "—"}
                  </span>
                  <strong className="text-xl leading-tight font-bold tracking-[-0.025em] text-foreground">
                    {experience.role}
                  </strong>
                  <span className="text-sm font-medium text-primary">
                    {experience.company}
                  </span>
                  <span className="text-base leading-7 text-muted-foreground">
                    {experience.description}
                  </span>
                </span>

                <span className="flex items-center gap-2 self-start font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary sm:py-1">
                  {experience.number}
                  <ArrowRightIcon
                    className="-rotate-45 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    size={15}
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
