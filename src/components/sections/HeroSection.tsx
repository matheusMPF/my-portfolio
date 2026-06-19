import Image from "next/image";

import heroOrb from "@/assets/hero-orb.png";
import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";

const heroActions = [
  {
    label: "Ver projetos",
    href: "#projetos",
    variant: "primary",
    showIcon: true,
  },
  {
    label: "Entrar em contato",
    href: "#contato",
    variant: "outline",
    showIcon: false,
  },
] as const;

const highlights = [
  { value: "2+", label: "anos de experiência" },
  { value: "10+", label: "projetos desenvolvidos" },
  { value: "8+", label: "Stacks de desenvolvimento" },
] as const;

export function HeroSection() {
  return (
    <Section
      aria-labelledby="hero-title"
      className="hero-section relative isolate overflow-hidden py-14 sm:py-20 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:py-16"
      id="inicio"
    >
      <div aria-hidden="true" className="hero-grid" />
      <div aria-hidden="true" className="hero-ambient" />

      <div className="relative z-10 grid items-center gap-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(380px,0.98fr)] lg:gap-8">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-background/50 px-3.5 py-2 font-mono text-[11px] text-muted-foreground backdrop-blur sm:text-xs">
            <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            Disponível para novos projetos
          </div>

          <h1
            className="max-w-[11ch] text-[clamp(3rem,8.5vw,5.5rem)] leading-[0.94] font-bold tracking-[-0.055em] text-foreground"
            id="hero-title"
          >
            Transformo ideias em produtos{" "}
            <span className="hero-title-accent">digitais</span>.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Sou Matheus Magalhães, desenvolvedor full stack apaixonado por tecnologia e
            criação de soluções digitais. Trabalho desenvolvendo aplicações web,
            landing pages e sistemas que unem boa experiência, performance e
            resultados reais para quem utiliza.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {heroActions.map((action) => (
              <Button
                data-ga-event="cta_click"
                data-ga-label={action.label}
                href={action.href}
                icon={
                  action.showIcon ? <ArrowRightIcon size={17} /> : undefined
                }
                iconPosition="end"
                key={action.href}
                variant={action.variant}
              >
                {action.label}
              </Button>
            ))}
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 sm:mt-14 sm:gap-8">
            {highlights.map((highlight) => (
              <div className="flex flex-col" key={highlight.label}>
                <dt className="text-xs leading-5 text-muted-foreground sm:text-sm">
                  {highlight.label}
                </dt>
                <dd className="order-first mb-1 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  {highlight.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-[40rem]">
          <div aria-hidden="true" className="hero-orb-halo" />
          <div aria-hidden="true" className="hero-orb-surface" />
          <Image
            alt="Forma abstrata tridimensional em tons de roxo e rosa"
            className="hero-orb-image object-contain"
            fill
            priority
            sizes="(max-width: 1023px) 90vw, 48vw"
            src={heroOrb}
          />
        </div>
      </div>
    </Section>
  );
}
