import type { CSSProperties } from "react";

import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/constants/site";
import { socialLinks } from "@/constants/social-links";

const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

export function ContactSection() {
  return (
    <Section
      className="relative isolate overflow-x-clip pb-28 sm:pb-36"
      id="contato"
      label="Contato"
    >
      <span
        aria-hidden="true"
        className="backdrop-word right-0 bottom-0 text-[clamp(8rem,26vw,22rem)]"
        data-reveal
      >
        olá.
      </span>

      <p className="font-serif text-[clamp(2.75rem,7vw,5rem)] leading-[1] tracking-[-0.02em]">
        <span className="block" data-reveal>
          Vamos
        </span>{" "}
        <span className="block italic" data-reveal style={stagger(1)}>
          conversar?
        </span>
      </p>
      <p
        className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground"
        data-reveal
        style={stagger(2)}
      >
        Quer trocar uma ideia sobre tecnologia ou sobre o meu trabalho? Me mande
        um e-mail ou me chame no LinkedIn.
      </p>

      <div data-reveal style={stagger(3)}>
        <a
          className="text-link mt-8 inline-flex items-center gap-2 font-serif text-[clamp(1.2rem,3.4vw,1.75rem)] break-all sm:break-normal"
          data-ga-event="contact_click"
          data-ga-label="mail"
          href={`mailto:${siteConfig.email}`}
        >
          {siteConfig.email}
          <ArrowRightIcon
            className="nudge hidden -rotate-45 sm:block"
            size={20}
          />
        </a>
      </div>

      <ul
        className="mt-6 flex gap-6 text-sm font-medium"
        data-reveal
        style={stagger(4)}
      >
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a
              className="text-link"
              data-ga-event="contact_click"
              data-ga-label={link.label}
              href={link.url}
              rel="noreferrer"
              target="_blank"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
