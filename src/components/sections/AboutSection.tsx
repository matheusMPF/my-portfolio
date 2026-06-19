import Image from "next/image";

import profilePhoto from "@/assets/minha-foto.jpeg";
import { Section } from "@/components/layout/Section";

export function AboutSection() {
  return (
    <Section
      aria-labelledby="about-title"
      className="border-y border-border py-20 sm:py-24 lg:py-28"
      id="sobre"
    >
      <div className="mb-5 flex items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase lg:mb-0">
        <span>01</span>
        <span aria-hidden="true">/</span>
        <span>Sobre</span>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(190px,0.75fr)_minmax(240px,0.78fr)_minmax(380px,1.45fr)] lg:gap-14">
        <h2
          className="max-w-xl text-3xl leading-tight font-bold tracking-[-0.035em] text-foreground sm:text-4xl lg:mt-4 lg:text-[2.5rem]"
          id="about-title"
        >
          Tudo começa com uma ideia.
        </h2>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-[18rem] overflow-hidden rounded-3xl border border-border bg-muted shadow-[0_24px_70px_-35px_var(--primary)] lg:mx-0">
          <Image
            alt="Matheus Magalhães, desenvolvedor full stack"
            className="object-cover object-center"
            fill
            sizes="(max-width: 1023px) 288px, 25vw"
            src={profilePhoto}
          />
        </div>

        <div className="space-y-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 lg:pt-1">
          <p>
            Tudo começou aos 16 anos com um desejo que ainda me acompanha: criar um
            jogo.
          </p>

          <p>
            O que começou como curiosidade para transformar ideias em realidade me
            levou ao desenvolvimento de software. Desde então, venho aprendendo,
            construindo projetos e descobrindo que programar vai muito além de
            escrever código, é criar experiências, resolver problemas e dar vida a
            novas possibilidades.
          </p>

          <p>
            Hoje atuo como desenvolvedor full stack, criando desde landing pages até
            aplicações web completas. Aquele sonho de criar um jogo continua vivo,
            mas evoluiu para algo maior: construir produtos digitais que gerem valor
            e transformem boas ideias em realidade.
          </p>
        </div>
      </div>
    </Section>
  );
}
