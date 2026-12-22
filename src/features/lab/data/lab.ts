import type { LabProject, RoadmapFocus, StudioPrinciple } from "../types";

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "play-archive",
    phase: "Origin Archive",
    title: "Early Play Store Releases",
    genre: "Mobile Games & Arcade Prototypes",
    description:
      "AreaScript began by shipping lightweight mobile games to Google Play—sharpening instincts around frame budgets, touch responsiveness, UI clarity, and end-to-end store deployment.",
    engine: "Game Engines · Mobile Publishing",
  },
  {
    id: "spatial-sandbox",
    phase: "Active Sandbox",
    title: "Real-Time Spatial & Shader Tests",
    genre: "Interactive Systems",
    description:
      "Small weekend experiments exploring isometric camera math, lightweight procedural geometry, and tactile physics interactions that keep engineering play alive.",
    engine: "3D Math · Prototypes",
  },
  {
    id: "future-indie",
    phase: "Upcoming Concept",
    title: "Future Indie Hobby Projects",
    genre: "Minimalist Strategy & Puzzle",
    description:
      "Reserved studio space for focused indie games built without bloat—combining crisp architectural aesthetics with tight mechanical loops.",
    engine: "Design Notes · R&D",
  },
];

export const ROADMAP_FOCUS: RoadmapFocus[] = [
  {
    index: "01",
    title: "AWS Cloud Architecture",
    detail:
      "Structured certification path covering IAM, VPC networking, ECS containers, RDS, and fault-tolerant design patterns.",
    stage: "Current Focus",
  },
  {
    index: "02",
    title: "Geospatial & PostGIS Tuning",
    detail:
      "Deepening spatial indexing, routing abstractions, and high-throughput location storage for mobility systems.",
    stage: "Applied R&D",
  },
  {
    index: "03",
    title: "Automated Delivery & CI/CD",
    detail:
      "Standardizing repeatable Docker builds, test gates, and zero-friction mobile/backend release pipelines.",
    stage: "Ongoing Practice",
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    title: "Systems Over Isolated Screens",
    body: "Every mobile app or interface is designed alongside the data schema, API contract, and deployment model that sustains it.",
  },
  {
    title: "Shipped Craft",
    body: "From early Google Play game releases to ReadMind AI, products are built to cross the finish line into real users' hands.",
  },
  {
    title: "Clarity & Maintainability",
    body: "Readable codebases, strict types, predictable containers, and restrained interfaces engineered to endure beyond version one.",
  },
];
