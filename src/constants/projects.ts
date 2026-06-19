import type { Project } from "@/types/project.type";

export const projects = [
  {
    title: "iDFC",
    context: "Ferreira Costa",
    description:
      "Plataforma de identidade digital criada para centralizar e simplificar a gestão de contas, acessos, autenticação e cadastros. Atuo continuamente em sua evolução junto à equipe de Business Partner.",
    tags: ["Contas", "Autenticação", "Cadastros"],
    liveUrl: "https://id.ferreiracosta.com/",
  },
  {
    title: "Sporthubs",
    context: "Startup",
    description:
      "Comunidade esportiva que conecta pessoas a eventos e espaços, reunindo descoberta de atividades, corridas e agendamentos em uma única plataforma.",
    tags: ["Comunidade", "Eventos", "Agendamentos"],
    liveUrl: "https://sporthubs.com.br/",
  },
  {
    title: "Dashboard Sporthubs",
    context: "Gestão esportiva",
    description:
      "Painel para estabelecimentos esportivos organizarem agendas, horários e reservas, além de acompanharem o fluxo de clientes em sua operação.",
    tags: ["Gestão", "Agenda", "Clientes"],
    liveUrl: "https://dashboard.sporthubs.com.br/login",
  },
  {
    title: "Julia Távora Psicologia",
    context: "Landing page",
    description:
      "Página profissional desenvolvida para apresentar serviços de psicologia com clareza, fortalecer a presença digital e facilitar o contato com novos pacientes.",
    tags: ["Psicologia", "Presença digital", "Contato"],
    liveUrl: "https://juliatavora.netlify.app/",
  },
] satisfies Project[];
