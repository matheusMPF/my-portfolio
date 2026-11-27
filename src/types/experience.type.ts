import type { StaticImageData } from "next/image";

export interface Experience {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  highlights?: string[];
  logo: StaticImageData;
  logoAlt: string;
}
