export type StackFilter = "all" | "client" | "backend" | "cloud";

export interface StackPillar {
  id: string;
  index: string;
  category: Exclude<StackFilter, "all">;
  title: string;
  focus: string;
  description: string;
  technologies: string[];
  practices: string[];
  span: string;
  iconKey: "mobile" | "web" | "backend" | "cloud";
}
