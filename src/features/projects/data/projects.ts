import { IMAGES } from "@/lib/constants";
import type { CaseStudy } from "../types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "taxigo",
    image: IMAGES.taxigo,
    techStack: ["Flutter", "Java Spring Boot", "PostgreSQL / PostGIS", "Angular", "Docker"],
    colSpan: "wide",
    storeLinks: [
      { id: "passenger", url: "https://play.google.com/store/apps/details?id=com.areascript.passenger_app" },
      { id: "driver", url: "https://play.google.com/store/apps/details?id=com.areascript.driver_app" },
    ],
  },
  {
    id: "readmind",
    image: IMAGES.readmind,
    techStack: ["Flutter", "Node.js", "PostgreSQL", "Gemini API", "Google Play"],
    colSpan: "narrow",
    storeLinks: [
      { id: "app", url: "https://play.google.com/store/apps/details?id=com.readmind.ai" },
    ],
  },
];