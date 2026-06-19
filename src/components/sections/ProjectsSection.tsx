import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { projects } from "@/constants/projects";

const githubUrl = "https://github.com/matheusMPF";

export function ProjectsSection() {
  return (
    <Section
      aria-labelledby="projects-title"
      className="border-b border-border py-20 sm:py-24"
      id="projetos"
    >
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">
              <span>03</span>
              <span aria-hidden="true">/</span>
              <span>Projetos</span>
            </div>
            <h2
              className="text-3xl leading-tight font-bold tracking-[-0.035em] text-foreground sm:text-4xl"
              id="projects-title"
            >
              Trabalhos selecionados.
            </h2>
          </div>

          <a
            className="group flex w-fit items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            data-ga-event="social_click"
            data-ga-label="GitHub: Ver todos os projetos"
            href={githubUrl}
            rel="noreferrer"
            target="_blank"
          >
            Ver todos
            <ArrowRightIcon
              className="-rotate-45 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              size={16}
            />
          </a>
        </div>

        <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title}>
              <a
                aria-label={`Abrir projeto ${project.title}`}
                className="group block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                data-ga-event="project_click"
                data-ga-label={project.title}
                href={project.liveUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Card
                  className="flex h-full min-h-64 flex-col justify-between gap-8 overflow-hidden border-border bg-card/55 p-6 transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:border-primary/60 group-hover:bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--primary)_18%,transparent),transparent_42%)] group-hover:shadow-[0_28px_65px_-35px_var(--primary)] sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.context}
                    </span>
                    <ArrowRightIcon
                      className="shrink-0 -rotate-45 text-muted-foreground transition-[color,transform] duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      size={18}
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-4">
                    <h3 className="text-xl font-bold tracking-[-0.025em] text-foreground sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="text-base leading-7 text-muted-foreground">
                      {project.description}
                    </p>
                  </div>

                  <ul aria-label={`Características de ${project.title}`} className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Badge className="border-transparent bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground">
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
