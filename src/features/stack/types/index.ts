export type StackFilter = "all" | "client" | "backend" | "cloud";

export interface StackPillar {
  id: "mobile" | "web" | "backend" | "cloud";
  category: Exclude<StackFilter, "all">;
  iconKey: "mobile" | "web" | "backend" | "cloud";
  span: string;
}

export interface StackPillarCopy {
  index: string;
  focus: string;
  title: string;
  description: string;
  technologies: string[];
  practices: string[];
}