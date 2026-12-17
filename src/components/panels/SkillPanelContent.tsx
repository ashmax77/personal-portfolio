"use client";

import { useState } from "react";
import { skillCategories } from "@/content/skills";
import RoleFilterChips from "@/components/roles/RoleFilterChips";
import RoleGroupedSkills from "@/components/roles/RoleGroupedSkills";
import type { RoleFilter } from "@/lib/roles";

export default function SkillPanelContent() {
  const [filter, setFilter] = useState<RoleFilter>("all");

  return (
    <div className="space-y-4">
      <RoleFilterChips value={filter} onChange={setFilter} />
      <RoleGroupedSkills categories={skillCategories} filter={filter} compact />
    </div>
  );
}
