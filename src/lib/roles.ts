import type { SpecialistRole } from "../types/portfolio.ts";

export type { SpecialistRole };
export type RoleFilter = "all" | SpecialistRole;

export const SPECIALIST_ROLES: readonly SpecialistRole[] = ["software", "ml", "ai"];

export const ROLE_LABELS: Record<SpecialistRole, string> = {
  software: "Software Engineer",
  ml: "ML Engineer",
  ai: "AI Engineer",
};

export const ROLE_SUMMARIES: Record<SpecialistRole, string> = {
  software: "Full-stack and mobile systems, APIs, and product interfaces.",
  ml: "Data pipelines, model comparison, and evaluation.",
  ai: "Retrieval, agents, and assistants that use model outputs in a product flow.",
};

export function parseRoleFilter(value: string | null | undefined): RoleFilter {
  if (value === "software" || value === "ml" || value === "ai") {
    return value;
  }
  return "all";
}

export function projectMatchesRole(
  roles: readonly SpecialistRole[],
  filter: RoleFilter
): boolean {
  return filter === "all" || roles.includes(filter);
}

export function skillCategoryMatchesRole(
  roles: readonly SpecialistRole[],
  filter: RoleFilter
): boolean {
  return filter === "all" || roles.includes(filter);
}

export function roleFilterHref(pathname: string, filter: RoleFilter): string {
  if (filter === "all") {
    return pathname;
  }
  return `${pathname}?role=${filter}`;
}
