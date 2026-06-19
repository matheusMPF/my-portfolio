import type { StaticImageData } from "next/image";

export interface Experience {
  number: string;
  company: string;
  role: string;
  period?: string;
  description: string;
  logo: StaticImageData;
  logoAlt: string;
}
