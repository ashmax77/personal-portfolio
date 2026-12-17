"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import RoleFilterChips from "@/components/roles/RoleFilterChips";
import RoleGroupedProjects from "@/components/roles/RoleGroupedProjects";
import { projects } from "@/content/projects";
import { parseRoleFilter, roleFilterHref } from "@/lib/roles";

function ProjectsArchiveBody() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const filter = parseRoleFilter(searchParams.get("role"));

  return (
    <div className="space-y-6">
      <RoleFilterChips
        value={filter}
        onChange={(next) => {
          router.replace(roleFilterHref(pathname, next), { scroll: false });
        }}
      />
      <RoleGroupedProjects projects={projects} filter={filter} />
    </div>
  );
}

export default function ProjectsArchive() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-400">Loading projects...</p>}>
      <ProjectsArchiveBody />
    </Suspense>
  );
}
