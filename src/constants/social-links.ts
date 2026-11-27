import { siteConfig } from "@/constants/site";
import type { SocialLink } from "@/types/social-link.type";

export const socialLinks = [
  { label: "LinkedIn", url: siteConfig.linkedinUrl },
  { label: "GitHub", url: siteConfig.githubUrl },
] satisfies SocialLink[];
