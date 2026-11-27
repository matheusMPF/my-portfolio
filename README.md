# Portfólio | Matheus Magalhães

Portfólio profissional desenvolvido para apresentar minha trajetória, experiências, tecnologias e projetos. A interface foi construída com foco em performance, acessibilidade, responsividade e uma experiência visual consistente nos temas claro e escuro.

## Tecnologias

- Next.js 16 com App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint
- Prettier

## Funcionalidades

- Navegação responsiva com menu mobile
- Temas claro e escuro com preferência persistida
- Layout editorial com tipografia serifada (Fraunces) e animações mínimas em CSS
- Seções de apresentação, stacks, projetos e experiências
- Links diretos para projetos e redes profissionais
- Componentes reutilizáveis e design system próprio
- Ícones SVG implementados localmente
- Metadata, Open Graph, `robots.txt` e `sitemap.xml`
- Suporte a `prefers-reduced-motion`

## Executando localmente

### Pré-requisitos

- Node.js 20 ou superior
- pnpm

### Instalação

```bash
pnpm install
pnpm dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando             | Descrição                                  |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Inicia o servidor de desenvolvimento       |
| `pnpm build`        | Gera o build otimizado de produção         |
| `pnpm start`        | Executa o build de produção                |
| `pnpm lint`         | Analisa o código com ESLint                |
| `pnpm format`       | Formata os arquivos com Prettier           |
| `pnpm format:check` | Verifica a formatação sem alterar arquivos |

## Estrutura

```text
src/
├── app/                 # Rotas, layout, estilos globais e SEO
├── assets/              # Imagens importadas pela aplicação
├── components/
│   ├── icons/           # Biblioteca local de ícones SVG
│   ├── layout/          # Header, footer, container e section
│   ├── sections/        # Seções da landing page
│   └── ui/              # Componentes do design system
├── constants/           # Conteúdo e configurações estáticas
├── hooks/               # Hooks reutilizáveis
├── lib/                 # Utilitários
└── types/               # Tipos de domínio
```

## Personalização

Os principais conteúdos ficam centralizados em `src/constants`:

- `experiences.ts`: experiências profissionais
- `projects.ts`: projetos selecionados
- `skills.ts`: tecnologias utilizadas
- `social-links.ts`: email e redes sociais
- `site.ts`: metadata e informações gerais

Antes do deploy, substitua a URL provisória em `src/constants/site.ts` pelo domínio definitivo do portfólio. Essa URL é utilizada pela Metadata API, pelo sitemap e pelo `robots.txt`.

## Deploy

O projeto está preparado para deploy na Vercel. Após importar o repositório, a plataforma detectará automaticamente a configuração do Next.js.

## Contato

- Email: [matheus.magalhaespf@outlook.com](mailto:matheus.magalhaespf@outlook.com)
- GitHub: [matheusMPF](https://github.com/matheusMPF)
- LinkedIn: [matheusmpf](https://www.linkedin.com/in/matheusmpf/)
