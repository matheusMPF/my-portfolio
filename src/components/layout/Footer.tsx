import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/constants/site";

const footerLinks = [
  { label: "E-mail", href: `mailto:${siteConfig.email}`, icon: MailIcon },
  { label: "LinkedIn", href: siteConfig.linkedinUrl, icon: LinkedinIcon },
  { label: "GitHub", href: siteConfig.githubUrl, icon: GithubIcon },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-lg text-foreground">
            {siteConfig.author}
          </p>
          <p className="text-xs text-muted-foreground">
            © {currentYear} · {siteConfig.role} · {siteConfig.location}
          </p>
        </div>

        <ul className="flex items-center gap-2">
          {footerLinks.map(({ label, href, icon: Icon }) => {
            const isExternal = href.startsWith("http");

            return (
              <li key={label}>
                <a
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  data-ga-event="social_click"
                  data-ga-label={`Footer: ${label}`}
                  href={href}
                  rel={isExternal ? "noreferrer" : undefined}
                  target={isExternal ? "_blank" : undefined}
                >
                  <Icon size={17} />
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
