# AGENTS.md

# Visão Geral

Este projeto consiste em uma Landing Page profissional desenvolvida para apresentar o perfil, experiências, habilidades e projetos do desenvolvedor.

O objetivo é criar um portfólio moderno, performático, acessível e otimizado para SEO, servindo como cartão de visitas profissional para recrutadores, clientes e parceiros.

A aplicação deve priorizar simplicidade, organização, qualidade visual e performance, evitando complexidade desnecessária.

---

# Filosofia do Projeto

## Ownership First

Este projeto prioriza controle total sobre a implementação.

Antes de adicionar qualquer dependência externa, avaliar:

1. O problema pode ser resolvido com código próprio?
2. A dependência realmente agrega valor?
3. O benefício supera o custo de manutenção?
4. Existe impacto negativo em performance ou bundle size?

Se houver dúvida, preferir implementação própria.

---

## Simplicidade Antes de Complexidade

O objetivo não é construir um SaaS ou sistema corporativo.

O objetivo é construir um portfólio profissional de alta qualidade.

Evitar:

* Overengineering
* Abstrações prematuras
* Dependências desnecessárias
* Estruturas excessivamente complexas

---

# Stack Tecnológica

## Obrigatório

### Core

* Next.js (App Router)
* TypeScript
* Tailwind CSS

### Qualidade

* ESLint
* Prettier

### Deploy

* Vercel

---

## Futuramente (Opcional)

Somente avaliar caso exista necessidade real.

### Analytics

* Google Analytics
* Microsoft Clarity

### Comunicação

* Resend

### Qualidade

* Husky
* Lint Staged

### Expansões

* Blog
* CMS
* Internacionalização (i18n)
* Dark Mode

---

## Não Utilizar Inicialmente

* Sentry
* Vitest
* Playwright
* Material UI
* Chakra UI
* Ant Design
* Mantine
* Lucide React
* React Icons
* Framer Motion

---

# Estrutura do Projeto

src/

├── app/

├── components/

│   ├── ui/

│   ├── icons/

│   ├── layout/

│   └── sections/

├── hooks/

├── lib/

├── constants/

├── types/

├── assets/

├── styles/

└── public/

---

# Organização das Pastas

## app

Responsável por:

* Rotas
* Layouts
* Metadata
* Server Components

---

## components

Componentes reutilizáveis.

### ui

Design System interno.

Exemplos:

* Button
* Card
* Input
* Textarea
* Badge
* Dialog
* Tooltip

---

### icons

Biblioteca própria de ícones SVG.

Exemplos:

* GithubIcon
* LinkedinIcon
* MenuIcon
* CloseIcon
* ArrowRightIcon

---

### layout

Estruturas compartilhadas.

Exemplos:

* Header
* Footer
* Navbar
* Container
* Section

---

### sections

Seções da Landing Page.

Exemplos:

* HeroSection
* AboutSection
* SkillsSection
* ProjectsSection
* ExperienceSection
* ContactSection

---

# Sistema de Componentes

## Design System Próprio

O projeto não deve utilizar bibliotecas de componentes.

Todo componente deve ser desenvolvido internamente.

---

## Referência Arquitetural

Os componentes devem seguir os princípios do shadcn/ui:

* Simples
* Reutilizáveis
* Acessíveis
* Composição sobre configuração
* Fácil manutenção

O shadcn/ui deve servir apenas como referência arquitetural e visual.

Nenhuma dependência do shadcn/ui deve ser instalada.

---

# Sistema de Ícones

Todos os ícones devem ser implementados localmente.

Estrutura:

components/icons/

Cada ícone deve:

* Utilizar SVG inline
* Ser tipado com TypeScript
* Aceitar props
* Ser reutilizável
* Não depender de bibliotecas externas

Exemplo:

interface IconProps {
size?: number;
className?: string;
}

---

# Convenções

## Componentes

Button.tsx

Card.tsx

HeroSection.tsx

---

## Hooks

useTheme.ts

useScrollPosition.ts

---

## Tipos

project.type.ts

social-link.type.ts

---

## Constantes

projects.ts

social-links.ts

skills.ts

---

# Imports

Utilizar aliases:

@/components

@/hooks

@/lib

@/types

@/constants

Evitar imports relativos extensos.

---

# Performance

## Performance First

Priorizar:

* Server Components
* Lazy Loading quando necessário
* Dynamic Imports quando necessário
* Tree Shaking
* Code Splitting
* Otimização de imagens
* Otimização de fontes

---

## Evitar

* Client Components desnecessários
* Dependências pesadas
* JavaScript excessivo
* Re-renderizações desnecessárias

---

# Imagens

Utilizar sempre:

next/image

Formatos preferenciais:

* WebP
* AVIF

Todas as imagens devem possuir:

* alt descritivo
* width
* height

---

# SEO

Implementar utilizando recursos nativos do Next.js:

* Metadata API
* Open Graph
* robots.txt
* sitemap.xml

Objetivos:

* Melhor indexação pelos mecanismos de busca.
* Melhor apresentação ao compartilhar o site em plataformas como LinkedIn, WhatsApp, Discord e Telegram.
* Melhor posicionamento orgânico.

---

# Acessibilidade

Todos os componentes devem respeitar princípios básicos de acessibilidade.

Implementar quando necessário:

* aria-label
* aria-describedby
* foco por teclado
* HTML semântico

Objetivo:

Experiência consistente para todos os usuários.

---

# Responsividade

Abordagem obrigatória:

Mobile First

Garantir funcionamento em:

* Mobile
* Tablet
* Desktop
* Ultrawide

---

# Animações

Prioridade:

1. CSS
2. Tailwind
3. APIs nativas do navegador

Utilizar:

* transition
* keyframes
* Intersection Observer

Evitar bibliotecas de animação.

As animações devem complementar a experiência sem prejudicar performance.

---

# Conteúdo

O conteúdo deve possuir foco em:

* Apresentação profissional
* Experiências
* Tecnologias
* Projetos
* Formas de contato

Cada seção deve possuir propósito claro e comunicação objetiva.

---

# Qualidade

Antes de publicar qualquer alteração:

Executar:

* ESLint
* Build do projeto

Não devem existir:

* Erros
* Warnings críticos
* Código morto

---

# Metas do Projeto

Lighthouse:

* Performance ≥ 95
* Accessibility ≥ 90
* Best Practices ≥ 95
* SEO ≥ 95

Core Web Vitals:

* LCP otimizado
* CLS próximo de zero
* INP otimizado

---

# Diretrizes para Agentes de IA

Ao gerar código:

1. Respeitar integralmente esta arquitetura.
2. Priorizar recursos nativos do Next.js.
3. Priorizar código próprio antes de bibliotecas externas.
4. Não adicionar dependências sem justificativa técnica clara.
5. Seguir o Design System interno.
6. Utilizar componentes reutilizáveis.
7. Priorizar performance e SEO.
8. Evitar duplicação de código.
9. Manter consistência visual e arquitetural.
10. Produzir código limpo, simples e de fácil manutenção.
11. Sempre sugerir melhorias quando identificar oportunidades relevantes.

---

# Objetivo Final

Construir um portfólio profissional que demonstre:

* Capacidade técnica
* Organização arquitetural
* Boas práticas de desenvolvimento
* Atenção a performance
* Atenção a acessibilidade
* Qualidade visual
* Capacidade de construir produtos escaláveis sem depender excessivamente de bibliotecas externas
