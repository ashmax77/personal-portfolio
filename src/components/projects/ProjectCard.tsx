import { CodeXml, ExternalLink } from "lucide-react";
import RoleTags from "@/components/roles/RoleTags";
import type { Project } from "@/types/portfolio";
import ProjectShot from "./ProjectShot";
import ProjectStatusBadge from "./ProjectStatusBadge";

type ProjectCardProps = {
  project: Project;
  compact?: boolean;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(project.github || project.demo);

  return (
    <article className="hud-panel group flex flex-col justify-between overflow-hidden rounded-xl transition-colors hover:border-cyan-300/45">
      <ProjectShot project={project} className="aspect-video w-full object-cover object-top" />
      <div className="flex flex-1 flex-col justify-between p-5">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-[0.16em] text-cyan-400">
            {project.category.toUpperCase()} · {project.period}
          </span>
          <ProjectStatusBadge status={project.status} />
        </div>

        <div className="mb-3">
          <RoleTags roles={project.roles} />
        </div>

        <h3 className="text-lg font-semibold text-slate-50">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-sky-300/90">{project.tagline}</p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {(project.cardTechnologies ?? project.technologies).map((tech) => (
            <li
              key={tech}
              className="rounded border border-sky-400/20 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {hasLinks && (
        <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-sky-400/15 pt-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-100"
            >
              <CodeXml className="h-3.5 w-3.5" aria-hidden="true" />
              Repo
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live
            </a>
          )}
        </div>
      )}
      </div>
    </article>
  );
}
