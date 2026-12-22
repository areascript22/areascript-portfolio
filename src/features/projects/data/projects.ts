import { IMAGES } from "@/lib/constants";
import type { CaseStudy } from "../types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "taxigo",
    image: IMAGES.taxigo,
    techStack: ["Flutter", "Java Spring Boot", "PostgreSQL / PostGIS", "Angular", "Docker"],
    colSpan: "wide",
  },
  {
    id: "readmind",
    image: IMAGES.readmind,
    techStack: ["Flutter", "Node.js", "PostgreSQL", "Gemini API", "Google Play"],
    colSpan: "narrow",
  },
];