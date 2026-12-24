import { withBasePath } from "@/lib/modelManifest";
import type { Project } from "@/types/portfolio";

export default function ProjectShot({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  if (!project.thumbnail) return null;

  return (
    <img
      src={withBasePath(project.thumbnail)}
      alt={`${project.title} screenshot`}
      className={className}
    />
  );
}
