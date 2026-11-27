import fcxLabsLogo from "@/assets/fcxlabs.jpg";
import hospitalSantaLuziaLogo from "@/assets/hptsantaluzia.jpg";
import starttecLogo from "@/assets/starttec.jpg";
import type { Experience } from "@/types/experience.type";

export const experiences = [
  {
    company: "FCx Labs (Ferreira Costa)",
    role: "Associate Software Engineer",
    period: "Nov/2024 – Atual",
    current: true,
    logo: fcxLabsLogo,
    logoAlt: "Logo da FCx Labs",
    description:
      "Atuação full stack no time de identidade e acesso (SSO) que atende os principais sistemas da empresa, com Next.js/TypeScript no front-end e C#/ASP.NET no back-end.",
    highlights: [
      "Front-end da plataforma iDFC desde a sua criação.",
      "Back-end em C#/ASP.NET, com Entity Framework, RabbitMQ e Redis.",
      "Captcha com contingência e migração de dados do Oracle legado.",
    ],
  },
  {
    company: "Starttec",
    role: "Estagiário de Desenvolvimento",
    period: "Abr/2024 – Out/2024",
    logo: starttecLogo,
    logoAlt: "Logo da Starttec",
    description:
      "Projeto STDoctor (atual ISA), plataforma de agendamento e consultas médicas. Evoluí a aplicação em React com código legado e desenvolvi endpoints e regras de negócio em PHP com PostgreSQL.",
  },
  {
    company: "Hospital de Olhos Santa Luzia",
    role: "Estagiário de TI",
    period: "Jul/2023 – Abr/2024",
    logo: hospitalSantaLuziaLogo,
    logoAlt: "Logo do Hospital de Olhos Santa Luzia",
    description: "Suporte técnico, helpdesk, manutenção de hardware e redes.",
  },
] satisfies Experience[];
