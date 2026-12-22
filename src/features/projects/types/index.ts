export interface ArchitectureLayer {
  layer: string;
  summary: string;
  stack: string;
}

export interface CaseStudy {
  id: "taxigo" | "readmind";
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  statusText: string;
  image: string;
  imageAlt: string;
  techStack: string[];
  colSpan: "wide" | "narrow";
  overview: string;
  highlights: {
    heading: string;
    detail: string;
  }[];
  architecture: ArchitectureLayer[];
  repoLabel: string;
}

export type ModalState =
  | { type: "closed" }
  | { type: "case-study"; project: CaseStudy }
  | { type: "about" }
  | { type: "lab" };
