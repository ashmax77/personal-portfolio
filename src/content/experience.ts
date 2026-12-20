import type { ExperienceItem } from "@/types/portfolio";

export const experience: ExperienceItem[] = [
  {
    id: "garbo-lead",
    role: "Team Leader & Full-Stack Contributor",
    organization: "Garbo Smart Waste Platform (Group Project)",
    period: "2026 — Present",
    type: "leadership",
    summary:
      "Coordinating architecture, sprint planning, and full-stack delivery across Next.js, Flutter, Spring Boot, and PostgreSQL.",
    highlights: [
      "Defined API contracts and database schemas so web and mobile tracks could ship in parallel",
      "Implemented core backend services and operator dashboard components",
    ],
    technologies: ["Next.js", "Spring Boot", "PostgreSQL", "Flutter"],
  },
  {
    id: "ies-labs-member",
    role: "Member — IES Labs",
    organization: "Faculty of IT, University of Moratuwa",
    period: "2025 — Present",
    type: "academic",
    summary:
      "Contribute to the design and development of software for the Faculty of IT within an engineering team.",
    highlights: [
      "Contribute to the design and development of software for the Faculty of IT within an engineering team.",
    ],
    technologies: [],
  },
];
