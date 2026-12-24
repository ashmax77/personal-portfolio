import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CodeXml, ExternalLink } from "lucide-react";
import PageShell from "@/components/common/PageShell";
import ProjectShot from "@/components/projects/ProjectShot";
import ProjectStatusBadge from "@/components/projects/ProjectStatusBadge";
import RoleTags from "@/components/roles/RoleTags";
import { getProjectBySlug, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title}`,
    description: `${project.tagline}. ${project.description}`,
  };
}

function ProjectPageSkeleton() {
  return (
    <div className="hud-panel-strong animate-pulse space-y-4 rounded-2xl p-6 sm:p-8">
      <div className="h-4 w-36 rounded bg-slate-800" />
      <div className="h-8 w-64 rounded bg-slate-800" />
      <div className="h-20 w-full rounded bg-slate-800/70" />
    </div>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PageShell eyebrow="LAB-02 // PROJECT LAB">
      <Suspense fallback={<ProjectPageSkeleton />}>
        <ProjectContent params={params} />
      </Suspense>
    </PageShell>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="space-y-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Projects
        </Link>

        {/* 1. Overview & Metadata */}
        <header className="hud-panel-strong space-y-5 overflow-hidden rounded-2xl p-6 sm:p-8">
          <ProjectShot
            project={project}
            className="-mx-6 -mt-6 mb-1 max-h-[28rem] w-[calc(100%+3rem)] object-cover object-top sm:-mx-8 sm:-mt-8 sm:w-[calc(100%+4rem)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-cyan-400">
              {project.category.toUpperCase()} · {project.period}
            </span>
            <ProjectStatusBadge status={project.status} />
          </div>

          <RoleTags roles={project.roles} />

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-1.5 text-lg text-sky-300">{project.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>
          </div>

          <dl className="grid gap-3 border-t border-sky-400/15 pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] text-slate-500">MY ROLE</dt>
              <dd className="mt-0.5 font-medium text-slate-100">{project.role}</dd>
            </div>
            {project.team && (
              <div>
                <dt className="font-mono text-[11px] text-slate-500">TEAM & TIMELINE</dt>
                <dd className="mt-0.5 font-medium text-slate-100">
                  {project.team} ({project.period})
                </dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-sky-400/25 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.github || project.demo) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600/70 px-4 py-2 text-sm text-slate-100 hover:border-cyan-400/60 hover:text-cyan-200"
                >
                  <CodeXml className="h-4 w-4" aria-hidden="true" />
                  View Repository
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/45 bg-cyan-400/15 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/25"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </header>

        {project.problem && (
          <section className="hud-panel space-y-2 rounded-xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-400">
              02 // PROBLEM
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{project.problem}</p>
          </section>
        )}

        <section className="grid gap-5 md:grid-cols-2">
          <div className="hud-panel space-y-3 rounded-xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-400">
              03 // MY CONTRIBUTIONS
            </h2>
            <ul className="list-disc space-y-2 pl-4 text-sm text-slate-200">
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {project.teamContributions && (
            <div className="hud-panel space-y-3 rounded-xl p-6">
              <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                04 // TEAM CONTRIBUTIONS
              </h2>
              <ul className="list-disc space-y-2 pl-4 text-sm text-slate-300">
                {project.teamContributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {project.results && (
          <section className="hud-panel space-y-3 rounded-xl p-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-emerald-400">
              {`${project.teamContributions ? "05" : "04"} // OUTCOME`}
            </h2>
            <ul className="list-disc space-y-2 pl-4 text-sm text-slate-200">
              {project.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </section>
        )}
      </article>
  );
}
