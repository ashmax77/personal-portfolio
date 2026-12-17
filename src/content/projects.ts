import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "garbo",
    title: "Garbo",
    tagline: "Smart Waste Management & Collection Coordination Platform",
    description:
      "A multi-platform smart waste management solution connecting citizens, collection crews, and municipal operators through real-time pickup scheduling, route visibility, and reporting.",
    problem:
      "Urban waste collection often suffers from missed pickups, uncoordinated routes, and lack of visibility for residents when reporting overflowing bins or scheduling bulky waste collection.",
    category: "Full-Stack & Mobile",
    role: "Group Leader & Full-Stack Contributor",
    roles: ["software"],
    team: "4-member university engineering team",
    period: "2026",
    status: "completed",
    technologies: ["Next.js", "Flutter", "Spring Boot", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    contributions: [
      "Led sprint planning, system architecture alignment, and milestone tracking across web, mobile, and backend tracks",
      "Designed the core PostgreSQL relational schema for collection zones, pickup requests, and crew assignments",
      "Implemented key REST API endpoints in Spring Boot and integrated the Next.js operations dashboard",
    ],
    teamContributions: [
      "Teammates developed the Flutter citizen/driver mobile screens and push notification flows",
      "Collaborative QA testing and API contract reviews across all 4 team members",
    ],
    architectureSummary:
      "A decoupled three-client architecture: a Next.js web portal for municipal operators, a Flutter mobile app for residents and drivers, and a Spring Boot REST API backed by PostgreSQL for scheduling, role-based access, and status telemetry.",
    techDecisions: [
      "Chose Spring Boot + PostgreSQL for strong transactional consistency around pickup assignments and status transitions",
      "Selected Next.js App Router for the operator dashboard to share TypeScript contracts and enable fast server-rendered reporting views",
      "Used Flutter for cross-platform citizen and driver apps from a single Dart codebase",
    ],
    implementationHighlights: [
      "Completed: Core domain entities, database migrations, authentication flow, and operator dashboard layout",
      "In Progress: Live route optimization heuristics and automated driver dispatch notifications",
    ],
    challenges: [
      {
        challenge: "Keeping web and mobile teams unblocked while API schemas were still evolving.",
        solution:
          "Defined versioned OpenAPI/JSON contracts early and seeded mock fixtures so frontend and Flutter development could proceed in parallel.",
      },
      {
        challenge: "Preventing duplicate crew assignments when multiple operators update a zone concurrently.",
        solution:
          "Enforced optimistic locking and status-transition validation at the Spring Boot service layer.",
      },
    ],
    results: [
      "Core scheduling, zone management, and request-tracking workflows verified in integration testing",
      "Zero schema-drift blockers across web and mobile sprints after adopting shared API contracts",
    ],
    lessonsLearned: [
      "Clear API contracts and ownership boundaries matter more than feature velocity in multi-stack team projects",
      "Separating completed capabilities from planned milestones builds trust during technical reviews",
    ],
    futureImprovements: [
      "Integrate map-based route clustering for high-density collection zones",
      "Add IoT fill-level sensor ingestion for smart bin telemetry",
    ],
    thumbnail: "/images/projects/garbo.webp",
    github: "https://github.com/CodeMIndsUoM/Garbo_web_dashboard",
    featured: true,
  },
  {
    slug: "aureli",
    title: "Aureli",
    tagline: "Personal Finance Platform",
    description:
      "A Flutter personal finance app with a Spring Boot REST API. It tracks transactions, savings reserves, category budgets, scheduled bills, and debts, with offline sync.",
    category: "Full-Stack & Mobile",
    role: "Full-Stack Developer",
    roles: ["software"],
    period: "2026",
    status: "completed",
    technologies: ["Flutter", "Spring Boot", "PostgreSQL", "Supabase", "Firebase"],
    contributions: [
      "Built the Flutter client and Spring Boot APIs for four core finance workflows",
      "Added scheduled payment reminders and budget alerts with Firebase Cloud Messaging",
    ],
    thumbnail: "/images/projects/aureli.webp",
    github: "https://github.com/ashmax77/Aureli",
    featured: true,
  },
  {
    slug: "whatsapp-ordering",
    title: "Multi-Agent WhatsApp Ordering System",
    tagline: "Multilingual WhatsApp ordering with deterministic checkout",
    description:
      "A WhatsApp AI ordering assistant for multi-branch restaurants, with multimodal voice and text ordering, hybrid retrieval, and deterministic price guardrails.",
    category: "AI & Backend",
    role: "AI / Backend Developer",
    roles: ["ai"],
    period: "2026",
    status: "in-progress",
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "Docker", "Prometheus"],
    contributions: [
      "Connected WhatsApp messaging to backend ordering, cart, and confirmation flows",
      "Supported multilingual text and voice ordering with documented conversation and load tests",
    ],
    thumbnail: "/images/projects/whatsapp-ordering.webp",
    github: "https://github.com/ashmax77/whatsapp-agent-ochestrate",
    featured: true,
  },
  {
    slug: "dengue-early-warning",
    title: "Dengue Early Warning system",
    tagline: "Public health intelligence for dengue risk in Sri Lanka",
    description:
      "A public-health platform for district-level dengue forecasts, habitat risk assessment, and multilingual guidance, with tools for case forecasts and potential mosquito breeding-site detection.",
    category: "AI & Public Health",
    role: "ML / Full-Stack Contributor",
    roles: ["ml", "ai"],
    period: "2026",
    status: "in-progress",
    technologies: ["Python", "FastAPI", "Next.js", "PyTorch", "PostgreSQL", "LangGraph"],
    contributions: [
      "Worked on dengue forecasting and a multilingual assistant grounded in official health guidance",
      "Targeted tools for case forecasts, geospatial risk views, and habitat detection",
    ],
    thumbnail: "/images/projects/dengue-early-warning.webp",
    github: "https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka",
    featured: true,
  },
  {
    slug: "shieldbot",
    title: "ShieldBot",
    tagline: "Production-oriented insurance RAG pipeline",
    description:
      "A RAG assistant for Ceylon Shield Insurance with hybrid retrieval, reranking, source citations, audience-aware access, guardrails, deterministic premium calculations, and a Gradio chat interface.",
    category: "AI & RAG",
    role: "AI Engineer",
    roles: ["ai"],
    period: "2026",
    status: "completed",
    technologies: ["Python", "OpenAI API", "Chroma", "BM25", "Sentence Transformers", "Gradio"],
    contributions: [
      "Built hybrid retrieval, reranking, audience filtering, and cited answers over insurance documents",
      "Evaluated retrieval quality and guardrail behavior on a fixed question set",
    ],
    thumbnail: "/images/projects/shieldbot.webp",
    github: "https://github.com/ashmax77/ShieldBot",
    featured: true,
  },
  {
    slug: "student-performance-ml",
    title: "Student Performance ML",
    tagline: "Risk classification for academic performance",
    description:
      "An end-to-end explainable ML system for student academic-risk prediction, with leak-safe tuning, SHAP explanations, fairness and calibration checks, MLflow, FastAPI, Next.js, Docker, and CI.",
    category: "Machine Learning",
    role: "ML Engineer",
    roles: ["ml"],
    period: "2026",
    status: "completed",
    technologies: ["Python", "scikit-learn", "SHAP", "MLflow", "FastAPI", "Next.js", "Docker"],
    contributions: [
      "Built a leakage-safe classification pipeline with EDA, preprocessing, and feature engineering",
      "Compared Logistic Regression and Random Forest on an at-risk prediction task",
    ],
    thumbnail: "/images/projects/student-performance-ml.webp",
    github: "https://github.com/ashmax77/student-performance-ml",
    featured: true,
  },
  {
    slug: "agrovision",
    title: "AgroVision",
    tagline: "Plant disease classification",
    description:
      "Explainable crop leaf disease classification focused on controlled-to-field generalization, using PyTorch, Grad-CAM, OpenCV, FastAPI, and MLflow.",
    category: "Machine Learning",
    role: "ML Engineer",
    roles: ["ml"],
    period: "2026",
    status: "in-progress",
    technologies: ["Python", "PyTorch", "TorchVision", "OpenCV", "Grad-CAM"],
    contributions: [
      "Training and comparing custom CNN and pretrained vision models with augmentation and regularization",
      "Evaluating macro F1, per-class recall, and controlled-to-field generalization",
    ],
    thumbnail: "/images/projects/agrovision.webp",
    github: "https://github.com/ashmax77/AgroVision",
    featured: true,
  },
  {
    slug: "movewell",
    title: "MoveWell",
    tagline: "Clinical booking platform",
    description:
      "A Next.js booking platform for patient appointments and real-time practitioner schedule management, using Firebase for auth, data, and serverless booking workflows.",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    roles: ["software"],
    period: "2026",
    status: "in-progress",
    technologies: ["Next.js", "React", "Tailwind CSS", "Firebase Auth", "Firestore", "Cloud Functions"],
    contributions: [
      "Developing appointment booking and practitioner schedule management in Next.js",
      "Integrating Firebase Auth, Firestore, Cloud Functions, and Hosting for serverless booking",
    ],
    thumbnail: "/images/projects/movewell.webp",
    featured: true,
  },
  {
    slug: "tradeflow",
    title: "TradeFlow",
    tagline: "Inventory and procurement SaaS",
    description:
      "A planned multi-tenant inventory and procurement SaaS with React interfaces, REST APIs, role-based access, and transactional stock reservations.",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    roles: ["software"],
    period: "2026",
    status: "prototype",
    technologies: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    contributions: [
      "Designing multi-tenant inventory, procurement workflows, and role-based access",
      "Planning secure REST APIs, stock reservations, and automated workflow tests",
    ],
    thumbnail: "/images/projects/tradeflow.webp",
    featured: false,
  },
  {
    slug: "moranet",
    title: "MoraNET",
    tagline: "Campus networking with Java NIO",
    description:
      "A Java 17 campus networking system built with Java NIO: event-driven TCP chat, token-authorized file transfer, UDP LAN discovery, role-based access control, and a console client, without a thread per client.",
    category: "Backend & Systems",
    role: "Software Developer",
    roles: ["software"],
    period: "2026",
    status: "completed",
    technologies: ["Java 17", "Java NIO", "TCP", "UDP"],
    contributions: [
      "Built event-driven TCP chat and token-authorized file transfer",
      "Added UDP LAN discovery and role-based access control for the console client",
    ],
    thumbnail: "/images/projects/moranet.webp",
    github: "https://github.com/ashmax77/MoraNET",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
