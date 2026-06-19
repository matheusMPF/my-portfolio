import type { Skill } from "@/types/skill.type";

export const skills = [
  { name: "TypeScript", category: "frontend", icon: "code" },
  { name: "React / Next", category: "frontend", icon: "react" },
  { name: "Node.js", category: "backend", icon: "terminal" },
  { name: "PostgreSQL", category: "backend", icon: "database" },
  { name: "Git", category: "tooling", icon: "git" },
  { name: "Tailwind", category: "frontend", icon: "sparkles" },
] satisfies Skill[];
