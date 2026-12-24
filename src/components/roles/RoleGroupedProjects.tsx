import ProjectCard from "@/components/projects/ProjectCard";
import { ROLE_LABELS, ROLE_SUMMARIES, SPECIALIST_ROLES, type RoleFilter } from "@/lib/roles";
import type { Project } from "@/types/portfolio";

type RoleGroupedProjectsProps = {
  projects: Project[];
  filter: RoleFilter;
  compact?: boolean;
};

export default function RoleGroupedProjects({
  projects,
  filter,
  compact = false,
}: RoleGroupedProjectsProps) {
  return (
    <div className="space-y-8">
      {SPECIALIST_ROLES.map((role) => {
        if (filter !== "all" && filter !== role) return null;
        const roleProjects = projects.filter((project) => project.roles.includes(role));
        if (roleProjects.length === 0) return null;
        return (
          <section key={role} className="space-y-4" aria-labelledby={`role-${role}-heading`}>
            <div>
              <h2
                id={`role-${role}-heading`}
                className="text-xl font-semibold text-slate-50"
              >
                {ROLE_LABELS[role]}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{ROLE_SUMMARIES[role]}</p>
            </div>
            <div className={compact ? "space-y-4" : "grid gap-5 md:grid-cols-2"}>
              {roleProjects.map((project) => (
                <ProjectCard key={`${role}-${project.slug}`} project={project} compact={compact} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
