import type { StaticImageData } from "next/image";

export interface Project {
  title: string;
  description: string;
  /** Contexto do projeto, exibido como selo ("Projeto pessoal", "Freelance"). */
  context: string;
  /** Situação atual, exibida como selo de destaque (por exemplo "Beta fechado"). */
  status?: string;
  tags: string[];
  liveUrl?: string;
  /** Texto do rodapé quando não há link público. */
  note?: string;
  /** Print real do projeto. Sem ele, o cartão mostra um placeholder neutro. */
  preview?: {
    src: StaticImageData;
    alt: string;
  };
}
