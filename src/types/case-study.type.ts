export interface CaseStudy {
  name: string;
  title: string;
  url: string;
  problem: string;
  solution: string;
  /** Trechos da solução destacados com grifo. */
  highlights: string[];
  contributions: string[];
  closing: string;
  stack: string[];
}
