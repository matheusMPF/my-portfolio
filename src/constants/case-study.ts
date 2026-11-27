import type { CaseStudy } from "@/types/case-study.type";

export const caseStudy = {
  name: "iDFC",
  title: "a plataforma de identidade digital da Ferreira Costa",
  url: "https://id.ferreiracosta.com/",
  problem:
    "Cada sistema da empresa tinha suas próprias regras e seu próprio jeito de autenticar e cadastrar pessoas, tudo duplicado e sem padrão.",
  solution:
    "O iDFC nasceu para resolver isso: uma plataforma de SSO e identidade, criada do zero, que centraliza a autenticação e o cadastro de pessoas e empresas. Hoje ela é a porta de entrada de 4 sistemas principais, incluindo os e-commerces B2C e B2B, com centenas de milhares de usuários ativos.",
  highlights: [
    "4 sistemas principais",
    "centenas de milhares de usuários ativos",
  ],
  contributions: [
    "Desenvolvi o front-end desde a criação da plataforma, por muito tempo como um dos dois devs responsáveis, em Next.js e TypeScript, com login social (Google e Apple), sessão com JWT e validação biométrica facial.",
    "Desenvolvo o back-end em C# e ASP.NET, com Entity Framework, RabbitMQ e Redis.",
    "Propus e implementei a verificação por captcha, com uma contingência que mantém o login funcionando se o provedor falhar.",
    "Propus e implementei a migração de dados de uma base legada em Oracle para o serviço de identidade.",
  ],
  closing:
    "Também fui uma das peças centrais nas integrações com o e-commerce B2B e o seller center do marketplace, e cuido da qualidade no dia a dia: ADRs, as primeiras feature flags do time, testes com Jest e xUnit, code review e onboarding de novos devs.",
  stack: ["Next.js", "TypeScript", "C#", "ASP.NET", "PostgreSQL", "Redis"],
} satisfies CaseStudy;
