import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";
import PageShell from "@/components/common/PageShell";
import ProjectsArchive from "@/components/projects/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project cards for Ashen Imalsha across software, machine learning, and AI engineering, each describing what the build does.",
};

export default function ProjectsPage() {
  return (
    <PageShell eyebrow="LAB-02 // PROJECT LAB">
      <div className="space-y-8">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-cyan-400">PROJECT ARCHIVE</p>
          <h1 className="mt-2 flex items-center gap-2.5 text-3xl font-bold text-slate-50">
            <FolderGit2 className="h-7 w-7 text-cyan-300" aria-hidden="true" />
            Projects
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Each card describes what the project does and who it is for.
          </p>
        </div>

        <ProjectsArchive />
      </div>
    </PageShell>
  );
}
