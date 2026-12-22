import { IMAGES } from "@/lib/constants";
import type { CaseStudy } from "../types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "taxigo",
    index: "01",
    category: "Distributed Mobility Platform",
    title: "TaxiGo",
    subtitle: "Full-stack ride-hailing ecosystem across mobile, web ops, and spatial backend.",
    description:
      "End-to-end ride-hailing infrastructure uniting separate Flutter Passenger and Driver apps, a Java Spring Boot core API backed by PostgreSQL/PostGIS geospatial queries, and an Angular operations dashboard packaged with Docker.",
    statusText: "Full-Stack Ecosystem",
    image: IMAGES.taxigo,
    imageAlt:
      "Two dark titanium smartphones displaying minimalist blue route maps beside a dark-mode fleet analytics desktop monitor",
    techStack: ["Flutter", "Java Spring Boot", "PostgreSQL / PostGIS", "Angular", "Docker"],
    colSpan: "wide",
    overview:
      "TaxiGo was architected to solve the full lifecycle of urban ride dispatch as a unified, container-ready platform. Rather than building an isolated demo screen, every client surface connects to a clean Spring Boot domain layer engineered for spatial matching, trip state consistency, and fleet administration.",
    highlights: [
      {
        heading: "Dual Mobile Clients",
        detail:
          "Dedicated Flutter applications tailored for passenger trip booking and live driver acceptance, route navigation, and status transitions.",
      },
      {
        heading: "Geospatial Dispatch Engine",
        detail:
          "PostgreSQL paired with PostGIS indexes driver coordinates and pickup radii directly at the database layer for fast proximity lookups.",
      },
      {
        heading: "Operations Command Web App",
        detail:
          "Angular admin dashboard enabling dispatchers to monitor active rides, driver records, fleet availability, and service metrics.",
      },
      {
        heading: "Containerized Deployment",
        detail:
          "Multi-service Docker configuration keeps backend, geospatial database, and web console reproducible from local dev to cloud hosts.",
      },
    ],
    architecture: [
      {
        layer: "Client Mobile Tier",
        summary: "Passenger booking flows and driver trip state management with responsive map UI.",
        stack: "Flutter · Dart · REST / Real-time Streams",
      },
      {
        layer: "Core Backend Service",
        summary: "Domain services for rider matching, fare estimation, authentication, and trip lifecycle rules.",
        stack: "Java · Spring Boot · Spring Security",
      },
      {
        layer: "Geospatial Data Layer",
        summary: "Relational trip history with spatial indexing for driver proximity and zone boundaries.",
        stack: "PostgreSQL · PostGIS",
      },
      {
        layer: "Operations & Runtime",
        summary: "Browser-based dispatch dashboard and isolated containerized deployment topology.",
        stack: "Angular · TypeScript · Docker",
      },
    ],
    repoLabel: "TaxiGo System Blueprint",
  },
  {
    id: "readmind",
    index: "02",
    category: "Published Mobile Product",
    title: "ReadMind AI",
    subtitle: "AI-powered English reading comprehension platform shipped on Google Play.",
    description:
      "A focused language-learning mobile product built with Flutter, Node.js, PostgreSQL, and the Gemini API—turning reading passages into structured comprehension exercises and instant contextual feedback.",
    statusText: "Published on Google Play",
    image: IMAGES.readmind,
    imageAlt:
      "Dark titanium smartphone angled over translucent smoked glass planes displaying a dark reading interface with subtle cyan highlight bars",
    techStack: ["Flutter", "Node.js", "PostgreSQL", "Gemini API", "Google Play"],
    colSpan: "narrow",
    overview:
      "ReadMind AI bridges structured English reading practice with adaptive AI analysis. Built end-to-end as a production mobile application and released on Google Play, it combines a calm dark-capable reader experience with reliable backend orchestration around the Gemini API.",
    highlights: [
      {
        heading: "Adaptive Comprehension Workflows",
        detail:
          "Passages are analyzed via the Gemini API to generate targeted questions, vocabulary guidance, and clear answer explanations.",
      },
      {
        heading: "Production Release Pipeline",
        detail:
          "Packaged, signed, tested, and published to Google Play with attention to fast cold starts and reliable offline/online state handling.",
      },
      {
        heading: "Clean API Orchestration",
        detail:
          "Node.js service layer shields API keys server-side, validates prompt outputs into predictable schemas, and manages user progress.",
      },
      {
        heading: "Structured Learning Persistence",
        detail:
          "PostgreSQL stores curated reading progress, session histories, and learner metrics cleanly for long-term retention.",
      },
    ],
    architecture: [
      {
        layer: "Mobile Application",
        summary: "Cross-platform Flutter reading workspace with distraction-free typography and quiz flows.",
        stack: "Flutter · Dart · Google Play",
      },
      {
        layer: "Application API",
        summary: "Server-side orchestration, request validation, schema formatting, and session handling.",
        stack: "Node.js · REST API",
      },
      {
        layer: "AI Comprehension Engine",
        summary: "Structured passage analysis, question synthesis, and contextual explanation generation.",
        stack: "Gemini API",
      },
      {
        layer: "Persistence Layer",
        summary: "Normalized relational schema tracking reading sessions, comprehension results, and content.",
        stack: "PostgreSQL",
      },
    ],
    repoLabel: "ReadMind AI Overview",
  },
];
