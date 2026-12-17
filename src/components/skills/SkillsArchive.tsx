"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import RoleFilterChips from "@/components/roles/RoleFilterChips";
import RoleGroupedSkills from "@/components/roles/RoleGroupedSkills";
import { skillCategories } from "@/content/skills";
import { parseRoleFilter, roleFilterHref } from "@/lib/roles";

function SkillsArchiveBody() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const filter = parseRoleFilter(searchParams.get("role"));

  return (
    <div className="space-y-4">
      <RoleFilterChips
        value={filter}
        onChange={(next) => {
          router.replace(roleFilterHref(pathname, next), { scroll: false });
        }}
      />
      <RoleGroupedSkills categories={skillCategories} filter={filter} />
    </div>
  );
}

export default function SkillsArchive() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-400">Loading skills...</p>}>
      <SkillsArchiveBody />
    </Suspense>
  );
}
