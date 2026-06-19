export interface SocialLink {
  label: string;
  url?: string;
  icon: "mail" | "github" | "linkedin" | "instagram";
  external?: boolean;
  variant: "primary" | "outline";
}
