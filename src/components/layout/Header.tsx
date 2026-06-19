"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { isTheme, THEME_STORAGE_KEY } from "@/constants/theme";

const navigation = [
  { label: "Sobre", href: "#sobre" },
  { label: "Stack", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
] as const;

function ThemeToggle() {
  useEffect(() => {
    function syncTheme(event: StorageEvent) {
      if (event.key === THEME_STORAGE_KEY && isTheme(event.newValue)) {
        document.documentElement.dataset.theme = event.newValue;
      }
    }

    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";

    root.dataset.theme = nextTheme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }

  return (
    <Button
      aria-label="Alternar entre tema claro e escuro"
      className="theme-toggle"
      icon={
        <>
          <SunIcon className="theme-icon theme-icon-light" size={18} />
          <MoonIcon className="theme-icon theme-icon-dark" size={18} />
        </>
      }
      onClick={toggleTheme}
    />
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          aria-label="Ir para o início"
          className="group flex shrink-0 items-center gap-2.5 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          href="#inicio"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground shadow-[0_8px_24px_-10px_var(--primary)] transition-transform group-hover:-rotate-3">
            MM
          </span>
          <span className="text-[15px]">Theus.dev</span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="block rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            className="hidden min-h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
            data-ga-event="cta_click"
            data-ga-label="Header: Vamos conversar"
            href="#contato"
          >
            Vamos conversar
            <ArrowRightIcon className="-rotate-45" size={16} />
          </Link>
          <Button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
            icon={
              isMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />
            }
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          />
        </div>
      </Container>

      <div
        className={`mobile-menu overflow-hidden border-border bg-background transition-[max-height,opacity] duration-300 lg:hidden ${
          isMenuOpen
            ? "max-h-[420px] border-t opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
        id="mobile-navigation"
      >
        <Container className="py-4">
          <nav aria-label="Navegação mobile">
            <ul className="flex flex-col">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    tabIndex={isMenuOpen ? 0 : -1}
                  >
                    {item.label}
                    <ArrowRightIcon size={17} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:hidden"
              data-ga-event="cta_click"
              data-ga-label="Menu mobile: Vamos conversar"
              href="#contato"
              onClick={() => setIsMenuOpen(false)}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Vamos conversar
              <ArrowRightIcon className="-rotate-45" size={17} />
            </Link>
          </nav>
        </Container>
      </div>
    </header>
  );
}
