"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "@/components/icons";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { isTheme, THEME_STORAGE_KEY } from "@/constants/theme";

const navigation = [
  { label: "Case", href: "#case" },
  { label: "Sobre", href: "#sobre" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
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
      className="theme-toggle border-transparent"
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
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <span
        aria-hidden="true"
        className="read-progress absolute inset-x-0 -bottom-px h-0.5 bg-primary"
      />
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          className="rounded-md font-serif text-xl tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          href="#inicio"
        >
          Matheus Magalhães
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <Button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="border-transparent lg:hidden"
            icon={isMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          />
        </div>
      </Container>

      <div
        className={`overflow-hidden border-border bg-background transition-[max-height,opacity] duration-300 lg:hidden ${
          isMenuOpen
            ? "max-h-[420px] border-t opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
        id="mobile-navigation"
      >
        <Container className="py-3">
          <nav aria-label="Navegação mobile">
            <ul className="flex flex-col">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="flex min-h-12 items-center rounded-md px-1 font-serif text-lg text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    tabIndex={isMenuOpen ? 0 : -1}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </header>
  );
}
