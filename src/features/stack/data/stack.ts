import type { StackPillar } from "../types";

export const STACK_PILLARS: StackPillar[] = [
  {
    id: "mobile",
    index: "01",
    category: "client",
    title: "Mobile Engineering",
    focus: "Cross-Platform Native Feel",
    description:
      "Production iOS and Android applications engineered from a single codebase with disciplined state management, smooth animations, and Play Store release experience.",
    technologies: ["Flutter", "Dart", "Google Play Console", "REST & Streams"],
    practices: [
      "Clean feature-first architecture",
      "Battery-conscious geolocation & maps",
      "Offline resilience and graceful error states",
    ],
    span: "lg:col-span-7",
    iconKey: "mobile",
  },
  {
    id: "web",
    index: "02",
    category: "client",
    title: "Full-Stack Web",
    focus: "Operational Consoles & Platforms",
    description:
      "Modern web platforms and administrative dashboards built for clarity, predictable state, and strong TypeScript ergonomics.",
    technologies: ["Next.js", "Angular", "TypeScript", "Tailwind CSS"],
    practices: [
      "Modular component architecture",
      "Role-aware dashboard interfaces",
      "Accessible, responsive layouts",
    ],
    span: "lg:col-span-5",
    iconKey: "web",
  },
  {
    id: "backend",
    index: "03",
    category: "backend",
    title: "Backend & Spatial Data",
    focus: "Distributed Services & Storage",
    description:
      "Transactional backend APIs designed for correctness, geospatial querying, and maintainable domain boundaries across mobile and web clients.",
    technologies: ["Java Spring Boot", "Node.js", "PostgreSQL", "PostGIS"],
    practices: [
      "Spatial indexing & proximity queries",
      "Strict schema validation & API contracts",
      "Stateless authentication & server security",
    ],
    span: "lg:col-span-5",
    iconKey: "backend",
  },
  {
    id: "cloud",
    index: "04",
    category: "cloud",
    title: "Cloud & DevOps",
    focus: "Containers & Delivery Automation",
    description:
      "Repeatable build, containerization, and cloud deployment workflows bridging local engineering environments with production reliability.",
    technologies: ["AWS", "Docker", "CI/CD Pipelines", "Linux"],
    practices: [
      "Multi-service container orchestration",
      "Automated build & release pipelines",
      "Cloud architecture cost & fault planning",
    ],
    span: "lg:col-span-7",
    iconKey: "cloud",
  },
];
