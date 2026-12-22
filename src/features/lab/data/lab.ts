import type { LabProject, RoadmapFocus, StudioPrinciple } from "../types";

export const LAB_PROJECTS: LabProject[] = [
  { id: "play-archive" },
  { id: "spatial-sandbox" },
  { id: "future-indie" },
];

export const ROADMAP_FOCUS: RoadmapFocus[] = [
  { index: "01", title: "Tooling & internal platforms", detail: "Small systems that reduce friction in delivery and operations.", stage: "Ongoing" },
  { index: "02", title: "Applied AI interfaces", detail: "Practical AI where it supports a real workflow — not a demo layer.", stage: "Exploring" },
  { index: "03", title: "Indie games & simulations", detail: "Design-led experiments that keep the studio curious and sharp.", stage: "In the lab" },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    title: "Engineering, not decoration",
    body: "Good software is measured by clarity, reliability, and the ability to evolve — not by how loud it looks.",
  },
  {
    title: "Systems over features",
    body: "I care about the whole product: the data model, the edge cases, the interface, and the infrastructure behind it.",
  },
  {
    title: "Craft with intent",
    body: "From business tools to indie experiments, the goal is the same: build things that feel deliberate and work well.",
  },
];