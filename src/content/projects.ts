import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "garbo",
    title: "Garbo",
    tagline: "Waste collection that residents, crews, and operators can follow",
    description:
      "Missed pickups and unclear collection status leave residents and crews out of sync. I led the university team that built Garbo so operators can schedule collection, assign crews, and track requests. The completed system uses a Next.js dashboard, Flutter apps, and a Spring Boot API.",
    problem:
      "Urban collection breaks down when pickups are missed, routes are uncoordinated, and residents cannot see what happened to a report.",
    category: "Full-Stack & Mobile",
    role: "Group Leader & Full-Stack Contributor",
    roles: ["software"],
    team: "University engineering team",
    period: "2026",
    status: "completed",
    technologies: ["Next.js", "Flutter", "Spring Boot", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    cardTechnologies: ["Spring Boot", "Next.js", "Flutter", "PostgreSQL", "Docker", "AWS", "Tailwind CSS", "Firebase"],
    contributions: [
      "Led planning, architecture, and delivery across the web, mobile, and backend tracks",
      "Designed the PostgreSQL schema and built core Spring Boot APIs plus the operator dashboard",
    ],
    teamContributions: [
      "Teammates built Flutter citizen and driver screens, notifications, and shared QA",
    ],
    results: [
      "Completed a multi-client collection workflow for scheduling, assignment, and request tracking",
    ],
    thumbnail: "/images/projects/garbo.jpg",
    github: "https://github.com/CodeMIndsUoM/Garbo_web_dashboard",
    featured: true,
  },
  {
    slug: "aureli",
    title: "Aureli",
    tagline: "Personal finance app that shows what is actually spendable",
    description:
      "Recording past expenses does not tell someone what they can still spend after savings and bills. I built Aureli as a Flutter app with a Spring Boot API for transactions, reserved savings, budgets, scheduled payments, and debts. New transactions can queue offline and sync later. The backend is deployed on Render.",
    problem:
      "People lose track of spendable money when savings, upcoming bills, and day-to-day expenses live in separate notes or apps.",
    category: "Full-Stack & Mobile",
    role: "Full-Stack Developer",
    roles: ["software"],
    period: "2026",
    status: "completed",
    technologies: ["Flutter", "Spring Boot", "PostgreSQL", "Supabase", "Firebase"],
    cardTechnologies: ["Flutter", "Dart", "Spring Boot", "Java", "PostgreSQL", "Supabase", "Firebase", "Docker"],
    contributions: [
      "Built the Flutter client and Spring Boot APIs for the core money workflows",
      "Added bill reminders, budget alerts, and offline transaction sync",
    ],
    results: [
      "Completed a working finance app with a live backend and offline-safe transaction entry",
    ],
    thumbnail: "/images/projects/aureli.jpg",
    github: "https://github.com/ashmax77/Aureli",
    featured: false,
  },
  {
    slug: "whatsapp-ordering",
    title: "Multi-Agent WhatsApp Ordering System",
    tagline: "WhatsApp ordering that keeps prices and confirmations in code",
    description:
      "Restaurant customers order in English, Sinhala, Tamil, and Singlish, but prices and order totals cannot be left to a language model. I built a WhatsApp assistant that answers from a knowledge base, takes voice or text orders, and places an order only after a priced summary is confirmed. Live retrieval checks passed on 19 December 2026.",
    problem:
      "A chat model can invent menu facts or totals, which is unsafe when a customer is placing a real order.",
    category: "AI & Backend",
    role: "AI / Backend Developer",
    roles: ["ai"],
    period: "2026",
    status: "completed",
    technologies: ["Python", "FastAPI", "Node.js", "Gemini", "PostgreSQL", "Docker"],
    cardTechnologies: ["Python", "FastAPI", "Node.js", "WhatsApp", "Gemini", "PostgreSQL", "Prometheus", "Docker", "Redis", "Baileys"],
    contributions: [
      "Connected WhatsApp messaging to grounded answers, cart building, and order confirmation",
      "Kept pricing, delivery checks, and order placement in deterministic backend tools",
    ],
    results: [
      "Live retrieval gate passed: Recall@4 59/63, Hit@1 62/63, and 0 internal leaks",
    ],
    thumbnail: "/images/projects/whatsapp-ordering.jpg",
    github: "https://github.com/ashmax77/whatsapp-agent-ochestrate",
    featured: false,
  },
  {
    slug: "dengue-early-warning",
    title: "Dengue Early Warning system",
    tagline: "District-level dengue risk tools for Sri Lanka",
    description:
      "Public-health teams need earlier, local dengue signals instead of waiting for scattered reports. I contribute to a platform for district forecasts, habitat risk, and multilingual guidance. The current build covers forecasting work, geospatial risk views, and an assistant grounded in official health guidance.",
    problem:
      "Dengue response is slower when case trends, breeding-site risk, and public guidance are hard to read in one place.",
    category: "AI & Public Health",
    role: "ML / Full-Stack Contributor",
    roles: ["ml", "ai"],
    period: "2026",
    status: "in-progress",
    technologies: ["Python", "FastAPI", "Next.js", "PyTorch", "PostgreSQL", "LangGraph"],
    cardTechnologies: ["Python", "FastAPI", "PyTorch", "Next.js", "React Native", "TypeScript", "Tailwind CSS", "Docker", "AWS S3"],
    contributions: [
      "Worked on dengue forecasting and a multilingual assistant grounded in official guidance",
      "Helped shape tools for case forecasts, geospatial risk views, and habitat detection",
    ],
    thumbnail: "/images/projects/dengue-early-warning.jpg",
    github: "https://github.com/TriAxis-Interactive/dengue-aware-Sri-Lanka",
    featured: false,
  },
  {
    slug: "shieldbot",
    title: "ShieldBot",
    tagline: "Insurance assistant that answers only from approved documents",
    description:
      "Insurance answers go wrong when a chatbot mixes old policies, internal notes, or invented premiums. I built ShieldBot for a fictional insurer so customer and staff modes retrieve the right documents, cite sources, and send premium maths to a calculator. On a 20-question set it reached Hit@6 of 100% and a guardrail pass rate of 100%.",
    problem:
      "A general chatbot can quote a superseded policy, leak internal guidance, or invent a premium figure.",
    category: "AI & RAG",
    role: "AI Engineer",
    roles: ["ai"],
    period: "2026",
    status: "completed",
    technologies: ["Python", "OpenAI API", "Chroma", "BM25", "Sentence Transformers", "Gradio"],
    cardTechnologies: ["Python", "OpenAI", "Chroma", "Gradio", "Hugging Face", "Jupyter", "uv"],
    contributions: [
      "Built hybrid retrieval, reranking, audience filtering, and cited answers",
      "Added guardrails and a deterministic premium calculator, then evaluated a fixed question set",
    ],
    results: [
      "Hit@6 100%, MRR 0.963, and guardrail pass rate 100% on the 20-question evaluation set",
    ],
    thumbnail: "/images/projects/shieldbot.jpg",
    github: "https://github.com/ashmax77/ShieldBot",
    demo: "https://ashenimalsha7-shieldbot.hf.space",
    featured: true,
  },
  {
    slug: "student-performance-ml",
    title: "Scholar-Guard",
    tagline: "Early-warning classifier for academically at-risk students",
    description:
      "Many student-grade models look accurate because they use later exam marks that would not exist at warning time. I built a leak-safe classifier on the UCI maths dataset, with SHAP explanations and a FastAPI plus Next.js review screen. At the chosen threshold the model caught 23 of 26 at-risk students in the held-out test set.",
    problem:
      "An early-warning model is misleading if it trains on the same grades it is supposed to predict.",
    category: "Machine Learning",
    role: "ML Engineer",
    roles: ["ml"],
    period: "2026",
    status: "completed",
    technologies: ["Python", "scikit-learn", "SHAP", "MLflow", "FastAPI", "Next.js", "Docker"],
    cardTechnologies: ["Python", "scikit-learn", "Pandas", "SHAP", "MLflow", "FastAPI", "Next.js", "TypeScript", "Docker"],
    contributions: [
      "Built a leakage-safe pipeline that excludes term and final grades from the features",
      "Compared models, set a recall-focused threshold, and served explanations through an API and UI",
    ],
    results: [
      "Held-out recall 0.885 and F1 0.622 at threshold 0.36, with human review required on every prediction",
    ],
    thumbnail: "/images/projects/scholar-guard.jpg",
    github: "https://github.com/ashmax77/student-performance-ml",
    featured: true,
  },
  {
    slug: "agrovision",
    title: "AgroVision",
    tagline: "Leaf-disease models tested beyond clean lab photos",
    description:
      "Plant-disease models often score well on tidy lab images and fail on field photos. I am building AgroVision to classify tomato and potato leaf disease, explain predictions with Grad-CAM, and measure the drop from controlled images to field images. The current repository is the research layout; training and the demo app are still in progress.",
    problem:
      "A high score on controlled leaf photos does not show whether a model will work on cluttered field images.",
    category: "Machine Learning",
    role: "ML Engineer",
    roles: ["ml"],
    period: "2026",
    status: "in-progress",
    technologies: ["Python", "PyTorch", "TorchVision", "OpenCV", "Grad-CAM"],
    cardTechnologies: ["Python", "PyTorch", "OpenCV", "MLflow", "ONNX", "FastAPI", "Next.js", "Grad-CAM"],
    contributions: [
      "Defined the controlled-to-field evaluation setup for tomato and potato disease classes",
      "Set up model comparison, Grad-CAM review, and the planned FastAPI and Next.js demo path",
    ],
    thumbnail: "/images/projects/agrovision.jpg",
    github: "https://github.com/ashmax77/AgroVision",
    featured: false,
  },
  {
    slug: "movewell",
    title: "MoveWell",
    tagline: "Clinic booking for patients and practitioner schedules",
    description:
      "Clinic booking breaks when patients cannot see open slots and staff cannot keep the day current. I shipped MoveWell as a Next.js booking app with Firebase auth, stored schedules, and serverless booking flows. Patients can request appointments and practitioners can manage the live schedule.",
    problem:
      "Appointment booking fails when availability, patient requests, and the practitioner calendar are not kept in one system.",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    roles: ["software"],
    period: "2026",
    status: "shipped",
    technologies: ["Next.js", "React", "Tailwind CSS", "Firebase Auth", "Firestore", "Cloud Functions"],
    contributions: [
      "Built appointment booking and practitioner schedule management in Next.js",
      "Connected Firebase Auth, Firestore, Cloud Functions, and Hosting for the shipped booking flow",
    ],
    results: [
      "Shipped a working booking flow for patient appointments and live practitioner schedules",
    ],
    thumbnail: "/images/projects/movewell.png",
    demo: "https://physiotherapist-portfolio.web.app/",
    featured: true,
  },
  {
    slug: "tradeflow",
    title: "TradeFlow",
    tagline: "Inventory and procurement prototype for multi-tenant stock control",
    description:
      "Growing sellers lose track of stock when purchasing, reservations, and role access live in separate sheets. I am prototyping TradeFlow as a multi-tenant inventory and procurement app with React screens, REST APIs, and reserved stock. The current work is the product design and planned service boundaries, not a finished deployment.",
    problem:
      "Stock counts drift when several people buy, reserve, and sell the same items without shared records.",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    roles: ["software"],
    period: "2026",
    status: "prototype",
    technologies: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    cardTechnologies: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    contributions: [
      "Designed multi-tenant inventory, procurement workflows, and role-based access",
      "Planned the REST APIs, stock reservations, and workflow tests for the prototype",
    ],
    thumbnail: "/images/projects/tradeflow.jpg",
    featured: false,
  },
  {
    slug: "moranet",
    title: "MoraNET",
    tagline: "Campus chat and file transfer without a thread per client",
    description:
      "A campus chat server becomes expensive if every connected student needs its own thread. I built MoraNET with Java NIO so one event loop can handle chat, token-based file transfer, LAN discovery, and role checks. The completed system includes a console client and a local web dashboard for the same backend.",
    problem:
      "A thread-per-client campus server wastes resources and makes chat, files, and access control harder to keep consistent.",
    category: "Backend & Systems",
    role: "Software Developer",
    roles: ["software"],
    period: "2026",
    status: "completed",
    technologies: ["Java 17", "Java NIO", "TCP", "UDP"],
    cardTechnologies: ["Java", "Maven", "JUnit 5", "JavaScript", "HTML5", "CSS3", "Docker"],
    contributions: [
      "Built event-driven TCP chat and token-authorized file transfer on Java NIO",
      "Added UDP LAN discovery, role-based access control, and a console client",
    ],
    results: [
      "Completed a working campus network with chat, file transfer, discovery, and role checks",
    ],
    thumbnail: "/images/projects/moranet.jpg",
    github: "https://github.com/ashmax77/MoraNET",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
