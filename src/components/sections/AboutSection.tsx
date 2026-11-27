import type { CSSProperties } from "react";

import { Section } from "@/components/layout/Section";
import { HandUnderline } from "@/components/ui/HandUnderline";

const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

export function AboutSection() {
  return (
    <Section id="sobre" label="Sobre">
      <p
        className="font-serif text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.15] tracking-[-0.01em] text-balance"
        data-reveal
      >
        Tudo começou aos 16 anos, com a vontade de{" "}
        <span className="relative inline-block italic">
          criar um jogo.
          <HandUnderline trigger="reveal" />
        </span>
      </p>
      <div className="mt-8 grid gap-6 text-lg leading-8 text-muted-foreground sm:grid-cols-2 sm:gap-10">
        <p data-reveal style={stagger(1)}>
          Essa curiosidade de transformar ideias em realidade me levou ao
          desenvolvimento de software. Com o tempo, descobri que programar vai
          muito além de escrever código: é resolver problemas e criar
          experiências.
        </p>
        <p data-reveal style={stagger(2)}>
          O jogo continua nos planos, mas o sonho cresceu: hoje quero construir
          produtos digitais que gerem valor. Sou desenvolvedor full stack no
          time de identidade e acesso da{" "}
          <span className="text-foreground">Ferreira Costa (FCx Labs)</span>.
        </p>
      </div>
    </Section>
  );
}
