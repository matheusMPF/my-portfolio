import type { ComponentType } from "react";

import {
  CodeIcon,
  DatabaseIcon,
  GitIcon,
  ReactIcon,
  SparklesIcon,
  TerminalIcon,
  type IconProps,
} from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { skills } from "@/constants/skills";
import type { Skill } from "@/types/skill.type";

const skillIcons: Record<Skill["icon"], ComponentType<IconProps>> = {
  code: CodeIcon,
  react: ReactIcon,
  terminal: TerminalIcon,
  database: DatabaseIcon,
  git: GitIcon,
  sparkles: SparklesIcon,
};

export function SkillsSection() {
  return (
    <Section
      aria-labelledby="skills-title"
      className="border-b border-border py-20 sm:py-24"
      id="habilidades"
    >
      <div className="flex flex-col gap-12">
        <div className="grid gap-5 lg:grid-cols-[1.5fr_0.8fr] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">
              <span>02</span>
              <span aria-hidden="true">/</span>
              <span>Stack</span>
            </div>
            <h2
              className="text-3xl leading-tight font-bold tracking-[-0.035em] text-foreground sm:text-4xl"
              id="skills-title"
            >
              Tecnologias que uso no dia a dia.
            </h2>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {skills.map((skill) => {
            const Icon = skillIcons[skill.icon];

            return (
              <li key={skill.name}>
                <Card className="group flex h-full min-h-28 flex-col justify-between gap-5 border-border bg-card/55 p-5 shadow-[0_18px_45px_-32px_var(--primary)] transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-[0_24px_55px_-30px_var(--primary)] sm:min-h-32">
                  <Icon
                    className="text-primary transition-transform duration-300 ease-out group-hover:scale-110"
                    size={25}
                  />
                  <h3 className="text-sm font-semibold text-foreground">
                    {skill.name}
                  </h3>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
