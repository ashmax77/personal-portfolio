"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import RoleFilterChips from "@/components/roles/RoleFilterChips";
import RoleGroupedProjects from "@/components/roles/RoleGroupedProjects";
import type { RoleFilter } from "@/lib/roles";

export default function ProjectPanelContent() {
  const [filter, setFilter] = useState<RoleFilter>("all");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
        <span>{featuredProjects.length} featured builds</span>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 font-mono text-cyan-300 hover:text-cyan-100"
        >
          All Projects
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <RoleFilterChips value={filter} onChange={setFilter} />
      <RoleGroupedProjects projects={featuredProjects} filter={filter} compact />
    </div>
  );
}
