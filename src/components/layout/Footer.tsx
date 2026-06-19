import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/constants/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-7 sm:py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted-foreground">
          © {currentYear} {siteConfig.author}. Feito com código e curiosidade.
        </p>

        <p className="font-mono text-xs tracking-wide text-muted-foreground">
          {siteConfig.version} — {siteConfig.location}
        </p>
      </Container>
    </footer>
  );
}
