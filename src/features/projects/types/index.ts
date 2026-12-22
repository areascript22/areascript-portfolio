export interface ArchitectureLayer {
  layer: string;
  summary: string;
  stack: string;
}

export interface CaseStudyHighlight {
  heading: string;
  detail: string;
}

export interface CaseStudy {
  id: "taxigo" | "readmind";
  image: string;
  techStack: string[];
  colSpan: "wide" | "narrow";
}

export interface CaseStudyCopy {
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  statusText: string;
  imageAlt: string;
  overview: string;
  highlights: CaseStudyHighlight[];
  architecture: ArchitectureLayer[];
}