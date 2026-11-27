import Image from "next/image";
import type { CSSProperties } from "react";

import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/constants/projects";
import { siteConfig } from "@/constants/site";
import type { Project } from "@/types/project.type";

/** Imagem do projeto ou, enquanto não houver print, um placeholder neutro. */
function ProjectPreview({ project }: { project: Project }) {
  if (project.preview) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl border-b border-border bg-muted">
        <Image
          alt={project.preview.alt}
          className="zoom-media object-cover object-center"
          fill
          sizes="(max-width: 767px) 92vw, 460px"
          src={project.preview.src}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-xl border-b border-border bg-foreground/[0.04]"
    >
      <span className="zoom-media font-serif text-[7rem] leading-none text-foreground/10 italic select-none">
        {project.title.charAt(0)}
      </span>
      <span className="absolute right-3 bottom-3 rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-[11px] text-muted-foreground">
        Prévia em breve
      </span>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projetos" label="Projetos" wide>
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <li
            data-reveal
            key={project.title}
            style={{ "--i": index } as CSSProperties}
          >
            <article className="lift flex h-full flex-col rounded-xl border border-border bg-card">
              <ProjectPreview project={project} />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="soft">{project.context}</Badge>
                  {project.status ? (
                    <Badge variant="accent">{project.status}</Badge>
                  ) : null}
                </div>

                <h3 className="mt-4 font-serif text-2xl">{project.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {project.description}
                </p>

                <ul
                  aria-label={`Tecnologias de ${project.title}`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Badge>{tag}</Badge>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  {project.liveUrl ? (
                    <Button
                      aria-label={`Visitar site ${project.title}`}
                      data-ga-event="project_click"
                      data-ga-label={project.title}
                      href={project.liveUrl}
                      icon={
                        <ArrowRightIcon
                          className="nudge -rotate-45"
                          size={15}
                        />
                      }
                      iconPosition="end"
                      rel="noreferrer"
                      target="_blank"
                    >
                      Visitar site
                    </Button>
                  ) : (
                    <p className="font-serif text-sm text-muted-foreground italic">
                      {project.note}
                    </p>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-muted-foreground" data-reveal>
        Mais código no{" "}
        <a
          className="text-link font-medium text-foreground"
          data-ga-event="social_click"
          data-ga-label="GitHub: perfil"
          href={siteConfig.githubUrl}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
        .
      </p>
    </Section>
  );
}
