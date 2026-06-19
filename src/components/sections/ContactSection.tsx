import type { ComponentType } from "react";

import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  type IconProps,
} from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { socialLinks } from "@/constants/social-links";
import type { SocialLink } from "@/types/social-link.type";

const contactIcons: Record<SocialLink["icon"], ComponentType<IconProps>> = {
  mail: MailIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
};

export function ContactSection() {
  return (
    <Section
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden py-24 sm:py-32 lg:py-36"
      id="contato"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_42%)]"
      />

      <div className="flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-5">
          <div className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">
            <span>05</span>
            <span aria-hidden="true">/</span>
            <span>Contato</span>
          </div>

          <h2
            className="flex max-w-4xl flex-col text-[clamp(2.25rem,6vw,4rem)] leading-[1.08] font-bold tracking-[-0.045em] text-foreground"
            id="contact-title"
          >
            <span>Tem uma ideia em mente?</span>
            <span className="hero-title-accent">Vamos construir juntos.</span>
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          Estou aberto a novos projetos, parcerias e oportunidades para transformar
          boas ideias em produtos digitais.
        </p>

        <ul className="flex max-w-4xl flex-wrap justify-center gap-3">
          {socialLinks.map((link) => {
            const Icon = contactIcons[link.icon];

            return (
              <li key={link.label}>
                {link.url ? (
                  <Button
                    className={link.icon === "mail" ? "max-w-full text-xs sm:text-sm" : ""}
                    data-ga-event="contact_click"
                    data-ga-label={link.label}
                    href={link.url}
                    icon={<Icon size={18} />}
                    rel={link.external ? "noreferrer" : undefined}
                    target={link.external ? "_blank" : undefined}
                    variant={link.variant}
                  >
                    {link.label}
                  </Button>
                ) : (
                  <Button
                    aria-label={`${link.label}, disponível em breve`}
                    disabled
                    icon={<Icon size={18} />}
                    variant={link.variant}
                  >
                    {link.label}
                    <span className="font-mono text-[10px] font-medium tracking-wide uppercase opacity-60">
                      Em breve
                    </span>
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
