import juliaTavoraPreview from "@/assets/projects/julia-tavora.jpg";
import type { Project } from "@/types/project.type";

/*
 * Para adicionar um print real:
 * 1. salve a imagem em src/assets/projects/ (ex.: sporthubs.webp), 1600×1000 (16:10);
 * 2. importe-a aqui: import sporthubsPreview from "@/assets/projects/sporthubs.webp";
 * 3. preencha: preview: { src: sporthubsPreview, alt: "Tela inicial do SportHubs ..." }
 */
export const projects: Project[] = [
  {
    title: "SportHubs",
    context: "Projeto pessoal",
    status: "Beta fechado",
    description:
      "Plataforma colaborativa que conecta pessoas a espaços esportivos e eventos. Desenvolvi a aplicação full stack em Next.js e montei toda a infraestrutura: VPS, Docker, Cloudflare, domínio e CI/CD com GitHub Actions.",
    tags: ["Next.js", "TypeScript", "Docker", "Cloudflare", "GitHub Actions"],
    note: "Acesso restrito durante o beta.",
  },
  {
    title: "Julia Távora Psicologia",
    context: "Freelance",
    description:
      "Site institucional para uma psicóloga divulgar seus serviços e facilitar o contato com novos pacientes.",
    tags: ["Site institucional", "Responsivo", "SEO"],
    liveUrl: "https://juliatavora.netlify.app/",
    preview: {
      src: juliaTavoraPreview,
      alt: "Página inicial do site da psicóloga Júlia Távora, com apresentação e botão para agendar consulta",
    },
  },
];
