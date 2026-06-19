import fcxLabsLogo from "@/assets/fcxlabs.jpg";
import hospitalSantaLuziaLogo from "@/assets/hptsantaluzia.jpg";
import startecLogo from "@/assets/startec.jpg";
import type { Experience } from "@/types/experience.type";

export const experiences = [
  {
    number: "03",
    company: "FCx Labs",
    role: "Desenvolvedor Front-end Júnior",
    period: "Nov. 2024 — Atual",
    logo: fcxLabsLogo,
    logoAlt: "Logo da FCx Labs",
    description:
      "Atuo em entregas contínuas e incrementais, desenvolvendo funcionalidades, conduzindo refatorações e solucionando problemas com foco em performance, experiência do usuário e escalabilidade. Aplico boas práticas de versionamento, testes unitários e padronização de código, mantendo alinhamento constante com o time e as necessidades do negócio.",
  },
  {
    number: "02",
    company: "Startec Soluções em Tecnologia",
    period: "abr. 2024 — out. 2024",
    role: "Estagiário de Desenvolvimento",
    logo: startecLogo,
    logoAlt: "Logo da Startec Soluções em Tecnologia",
    description:
      "Atuei no desenvolvimento de soluções completas com React no front-end e PHP com SQL no back-end. Também apliquei boas práticas de versionamento com Git e GitHub, colaborando de forma organizada no controle e na evolução do código.",
  },
  {
    number: "01",
    company: "Hospital de Olhos Santa Luzia",
    role: "Estagiário de TI",
    period: "jul. 2023 — abr. 2024",
    logo: hospitalSantaLuziaLogo,
    logoAlt: "Logo do Hospital de Olhos Santa Luzia",
    description:
      "Fui responsável pelo diagnóstico e pela resolução de problemas, incluindo manutenção e substituição de componentes, suporte em redes de computadores e acompanhamento de incidentes, sempre buscando agilidade e eficiência no atendimento.",
  },
] satisfies Experience[];
