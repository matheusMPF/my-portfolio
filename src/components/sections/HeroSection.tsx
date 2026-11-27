import Image from "next/image";
import type { CSSProperties } from "react";

import profilePhoto from "@/assets/minha-foto.jpeg";
import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { HandUnderline } from "@/components/ui/HandUnderline";
import { siteConfig } from "@/constants/site";

const facts = [
  "2+ anos em produção",
  "front e back, de ponta a ponta",
  "4 sistemas integrados",
] as const;

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
const line = (index: number) => ({ "--i": index }) as CSSProperties;

export function HeroSection() {
  return (
    <Section
      className="relative pt-12 sm:pt-20 lg:pt-24"
      data-tilt-area
      id="inicio"
    >
      <div className="grid items-end gap-12 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
        <div>
          <p className="fade-in flex items-center gap-3 text-sm text-muted-foreground">
            <span aria-hidden="true" className="live-dot" />
            <span>
              {siteConfig.location}
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {siteConfig.role}
            </span>
          </p>

          <h1 className="mt-6 font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] font-normal tracking-[-0.02em]">
            <span className="hero-line block" style={line(0)}>
              Do problema
            </span>{" "}
            <span className="hero-line block" style={line(1)}>
              à solução,
            </span>{" "}
            <span className="hero-line block" style={line(2)}>
              <span className="relative inline-block italic">
                de ponta a ponta.
                <HandUnderline />
              </span>
            </span>
          </h1>

          <p
            className="fade-in mt-8 max-w-xl text-lg leading-8 text-muted-foreground"
            style={delay(380)}
          >
            Oi, eu sou o Matheus. Trabalho com{" "}
            <span className="text-foreground">React, Next.js e C#/.NET</span> e
            cuido do front-end ao back-end para que o software funcione bem para
            quem usa e para o negócio.
          </p>

          <div
            className="fade-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
            style={delay(480)}
          >
            <Button
              data-ga-event="cta_click"
              data-ga-label="Hero: Ver case"
              href="#case"
              icon={<ArrowRightIcon className="rotate-90" size={16} />}
              iconPosition="end"
              variant="primary"
            >
              Ver case
            </Button>
            <a
              className="text-link font-medium"
              data-ga-event="social_click"
              data-ga-label="Hero: LinkedIn"
              href={siteConfig.linkedinUrl}
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground">
            {facts.map((fact, index) => (
              <li
                className="fade-in"
                key={fact}
                style={delay(620 + index * 140)}
              >
                {index > 0 ? (
                  <span aria-hidden="true" className="mr-2">
                    ·
                  </span>
                ) : null}
                {fact}
              </li>
            ))}
          </ul>

          <a
            className="scroll-cue fade-in mt-14 hidden w-fit items-center gap-3 text-xs text-muted-foreground transition-colors hover:text-foreground md:flex"
            href="#case"
            style={delay(1100)}
          >
            <span className="relative block h-8 w-px overflow-hidden bg-border">
              <span className="absolute inset-x-0 top-0 block h-3 bg-primary" />
            </span>
            role para ver o case
          </a>
        </div>

        <figure className="mx-auto w-full max-w-[16rem] md:mx-0 md:mb-16 md:max-w-none">
          <div className="tilt relative">
            <div aria-hidden="true" className="photo-frame" />
            <div className="photo-reveal relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
              <Image
                alt="Retrato de Matheus Magalhães"
                className="object-cover object-[50%_28%]"
                fill
                placeholder="blur"
                priority
                sizes="(max-width: 767px) 256px, 320px"
                src={profilePhoto}
              />
            </div>
          </div>
          <figcaption
            className="fade-in mt-6 font-serif text-sm text-muted-foreground italic"
            style={delay(1200)}
          >
            Matheus Magalhães
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
