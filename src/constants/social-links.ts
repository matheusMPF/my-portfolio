import type { SocialLink } from "@/types/social-link.type";

export const socialLinks = [
  {
    label: "matheus.magalhaespf@outlook.com",
    url: "mailto:matheus.magalhaespf@outlook.com",
    icon: "mail",
    variant: "primary",
  },
  {
    label: "GitHub",
    url: "https://github.com/matheusMPF",
    icon: "github",
    external: true,
    variant: "outline",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/matheus-magalh%C3%A3es-311560277/",
    icon: "linkedin",
    external: true,
    variant: "outline",
  },
  {
    label: "Instagram",
    icon: "instagram",
    variant: "outline",
  },
] satisfies SocialLink[];
