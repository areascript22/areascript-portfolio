export interface ArchitectureLayer {
  layer: string;
  summary: string;
  stack: string;
}

export interface CaseStudy {
  id: 'taxigo' | 'readmind';
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  statusText: string;
  image: string;
  imageAlt: string;
  techStack: string[];
  colSpan: 'wide' | 'narrow';
  overview: string;
  highlights: {
    heading: string;
    detail: string;
  }[];
  architecture: ArchitectureLayer[];
  repoLabel: string;
}

export type StackFilter = 'all' | 'client' | 'backend' | 'cloud';

export interface StackPillar {
  id: string;
  index: string;
  category: Exclude<StackFilter, 'all'>;
  title: string;
  focus: string;
  description: string;
  technologies: string[];
  practices: string[];
  span: string;
  iconKey: 'mobile' | 'web' | 'backend' | 'cloud';
}

export interface LabProject {
  id: string;
  phase: string;
  title: string;
  genre: string;
  description: string;
  engine: string;
}

export interface RoadmapFocus {
  index: string;
  title: string;
  detail: string;
  stage: string;
}

export const STUDIO_EMAIL = 'areascript22@gmail.com';

export const HERO_IMAGE = '/src/assets/images/hero_areas_grid_1797878314996.jpg';
export const LAB_BANNER_IMAGE = '/src/assets/images/indie_lab_banner_1797878316579.jpg';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'taxigo',
    index: '01',
    category: 'Distributed Mobility Platform',
    title: 'TaxiGo',
    subtitle: 'Full-stack ride-hailing ecosystem across mobile, web ops, and spatial backend.',
    description:
      'End-to-end ride-hailing infrastructure uniting separate Flutter Passenger and Driver apps, a Java Spring Boot core API backed by PostgreSQL/PostGIS geospatial queries, and an Angular operations dashboard packaged with Docker.',
    statusText: 'Full-Stack Ecosystem',
    image: '/src/assets/images/taxigo_showcase_1797878314946.jpg',
    imageAlt:
      'Two dark titanium smartphones displaying minimalist blue route maps beside a dark-mode fleet analytics desktop monitor',
    techStack: ['Flutter', 'Java Spring Boot', 'PostgreSQL / PostGIS', 'Angular', 'Docker'],
    colSpan: 'wide',
    overview:
      'TaxiGo was architected to solve the full lifecycle of urban ride dispatch as a unified, container-ready platform. Rather than building an isolated demo screen, every client surface connects to a clean Spring Boot domain layer engineered for spatial matching, trip state consistency, and fleet administration.',
    highlights: [
      {
        heading: 'Dual Mobile Clients',
        detail:
          'Dedicated Flutter applications tailored for passenger trip booking and live driver acceptance, route navigation, and status transitions.'
      },
      {
        heading: 'Geospatial Dispatch Engine',
        detail:
          'PostgreSQL paired with PostGIS indexes driver coordinates and pickup radii directly at the database layer for fast proximity lookups.'
      },
      {
        heading: 'Operations Command Web App',
        detail:
          'Angular admin dashboard enabling dispatchers to monitor active rides, driver records, fleet availability, and service metrics.'
      },
      {
        heading: 'Containerized Deployment',
        detail:
          'Multi-service Docker configuration keeps backend, geospatial database, and web console reproducible from local dev to cloud hosts.'
      }
    ],
    architecture: [
      {
        layer: 'Client Mobile Tier',
        summary: 'Passenger booking flows and driver trip state management with responsive map UI.',
        stack: 'Flutter · Dart · REST / Real-time Streams'
      },
      {
        layer: 'Core Backend Service',
        summary: 'Domain services for rider matching, fare estimation, authentication, and trip lifecycle rules.',
        stack: 'Java · Spring Boot · Spring Security'
      },
      {
        layer: 'Geospatial Data Layer',
        summary: 'Relational trip history with spatial indexing for driver proximity and zone boundaries.',
        stack: 'PostgreSQL · PostGIS'
      },
      {
        layer: 'Operations & Runtime',
        summary: 'Browser-based dispatch dashboard and isolated containerized deployment topology.',
        stack: 'Angular · TypeScript · Docker'
      }
    ],
    repoLabel: 'TaxiGo System Blueprint'
  },
  {
    id: 'readmind',
    index: '02',
    category: 'Published Mobile Product',
    title: 'ReadMind AI',
    subtitle: 'AI-powered English reading comprehension platform shipped on Google Play.',
    description:
      'A focused language-learning mobile product built with Flutter, Node.js, PostgreSQL, and the Gemini API—turning reading passages into structured comprehension exercises and instant contextual feedback.',
    statusText: 'Published on Google Play',
    image: '/src/assets/images/readmind_showcase_1797878314335.jpg',
    imageAlt:
      'Dark titanium smartphone angled over translucent smoked glass planes displaying a dark reading interface with subtle cyan highlight bars',
    techStack: ['Flutter', 'Node.js', 'PostgreSQL', 'Gemini API', 'Google Play'],
    colSpan: 'narrow',
    overview:
      'ReadMind AI bridges structured English reading practice with adaptive AI analysis. Built end-to-end as a production mobile application and released on Google Play, it combines a calm dark-capable reader experience with reliable backend orchestration around the Gemini API.',
    highlights: [
      {
        heading: 'Adaptive Comprehension Workflows',
        detail:
          'Passages are analyzed via the Gemini API to generate targeted questions, vocabulary guidance, and clear answer explanations.'
      },
      {
        heading: 'Production Release Pipeline',
        detail:
          'Packaged, signed, tested, and published to Google Play with attention to fast cold starts and reliable offline/online state handling.'
      },
      {
        heading: 'Clean API Orchestration',
        detail:
          'Node.js service layer shields API keys server-side, validates prompt outputs into predictable schemas, and manages user progress.'
      },
      {
        heading: 'Structured Learning Persistence',
        detail:
          'PostgreSQL stores curated reading progress, session histories, and learner metrics cleanly for long-term retention.'
      }
    ],
    architecture: [
      {
        layer: 'Mobile Application',
        summary: 'Cross-platform Flutter reading workspace with distraction-free typography and quiz flows.',
        stack: 'Flutter · Dart · Google Play'
      },
      {
        layer: 'Application API',
        summary: 'Server-side orchestration, request validation, schema formatting, and session handling.',
        stack: 'Node.js · REST API'
      },
      {
        layer: 'AI Comprehension Engine',
        summary: 'Structured passage analysis, question synthesis, and contextual explanation generation.',
        stack: 'Gemini API'
      },
      {
        layer: 'Persistence Layer',
        summary: 'Normalized relational schema tracking reading sessions, comprehension results, and content.',
        stack: 'PostgreSQL'
      }
    ],
    repoLabel: 'ReadMind AI Overview'
  }
];

export const STACK_PILLARS: StackPillar[] = [
  {
    id: 'mobile',
    index: '01',
    category: 'client',
    title: 'Mobile Engineering',
    focus: 'Cross-Platform Native Feel',
    description:
      'Production iOS and Android applications engineered from a single codebase with disciplined state management, smooth animations, and Play Store release experience.',
    technologies: ['Flutter', 'Dart', 'Google Play Console', 'REST & Streams'],
    practices: [
      'Clean feature-first architecture',
      'Battery-conscious geolocation & maps',
      'Offline resilience and graceful error states'
    ],
    span: 'lg:col-span-7',
    iconKey: 'mobile'
  },
  {
    id: 'web',
    index: '02',
    category: 'client',
    title: 'Full-Stack Web',
    focus: 'Operational Consoles & Platforms',
    description:
      'Modern web platforms and administrative dashboards built for clarity, predictable state, and strong TypeScript ergonomics.',
    technologies: ['Next.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
    practices: [
      'Modular component architecture',
      'Role-aware dashboard interfaces',
      'Accessible, responsive layouts'
    ],
    span: 'lg:col-span-5',
    iconKey: 'web'
  },
  {
    id: 'backend',
    index: '03',
    category: 'backend',
    title: 'Backend & Spatial Data',
    focus: 'Distributed Services & Storage',
    description:
      'Transactional backend APIs designed for correctness, geospatial querying, and maintainable domain boundaries across mobile and web clients.',
    technologies: ['Java Spring Boot', 'Node.js', 'PostgreSQL', 'PostGIS'],
    practices: [
      'Spatial indexing & proximity queries',
      'Strict schema validation & API contracts',
      'Stateless authentication & server security'
    ],
    span: 'lg:col-span-5',
    iconKey: 'backend'
  },
  {
    id: 'cloud',
    index: '04',
    category: 'cloud',
    title: 'Cloud & DevOps',
    focus: 'Containers & Delivery Automation',
    description:
      'Repeatable build, containerization, and cloud deployment workflows bridging local engineering environments with production reliability.',
    technologies: ['AWS', 'Docker', 'CI/CD Pipelines', 'Linux'],
    practices: [
      'Multi-service container orchestration',
      'Automated build & release pipelines',
      'Cloud architecture cost & fault planning'
    ],
    span: 'lg:col-span-7',
    iconKey: 'cloud'
  }
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'play-archive',
    phase: 'Origin Archive',
    title: 'Early Play Store Releases',
    genre: 'Mobile Games & Arcade Prototypes',
    description:
      'AreaScript began by shipping lightweight mobile games to Google Play—sharpening instincts around frame budgets, touch responsiveness, UI clarity, and end-to-end store deployment.',
    engine: 'Game Engines · Mobile Publishing'
  },
  {
    id: 'spatial-sandbox',
    phase: 'Active Sandbox',
    title: 'Real-Time Spatial & Shader Tests',
    genre: 'Interactive Systems',
    description:
      'Small weekend experiments exploring isometric camera math, lightweight procedural geometry, and tactile physics interactions that keep engineering play alive.',
    engine: '3D Math · Prototypes'
  },
  {
    id: 'future-indie',
    phase: 'Upcoming Concept',
    title: 'Future Indie Hobby Projects',
    genre: 'Minimalist Strategy & Puzzle',
    description:
      'Reserved studio space for focused indie games built without bloat—combining crisp architectural aesthetics with tight mechanical loops.',
    engine: 'Design Notes · R&D'
  }
];

export const ROADMAP_FOCUS: RoadmapFocus[] = [
  {
    index: '01',
    title: 'AWS Cloud Architecture',
    detail: 'Structured certification path covering IAM, VPC networking, ECS containers, RDS, and fault-tolerant design patterns.',
    stage: 'Current Focus'
  },
  {
    index: '02',
    title: 'Geospatial & PostGIS Tuning',
    detail: 'Deepening spatial indexing, routing abstractions, and high-throughput location storage for mobility systems.',
    stage: 'Applied R&D'
  },
  {
    index: '03',
    title: 'Automated Delivery & CI/CD',
    detail: 'Standardizing repeatable Docker builds, test gates, and zero-friction mobile/backend release pipelines.',
    stage: 'Ongoing Practice'
  }
];

export const STUDIO_PRINCIPLES = [
  {
    title: 'Systems Over Isolated Screens',
    body: 'Every mobile app or interface is designed alongside the data schema, API contract, and deployment model that sustains it.'
  },
  {
    title: 'Shipped Craft',
    body: 'From early Google Play game releases to ReadMind AI, products are built to cross the finish line into real users’ hands.'
  },
  {
    title: 'Clarity & Maintainability',
    body: 'Readable codebases, strict types, predictable containers, and restrained interfaces engineered to endure beyond version one.'
  }
];
