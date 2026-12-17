import { skillCategoryMatchesRole, type RoleFilter } from "@/lib/roles";
import type { SkillCategory } from "@/types/portfolio";

type RoleGroupedSkillsProps = {
  categories: SkillCategory[];
  filter: RoleFilter;
  compact?: boolean;
};

export default function RoleGroupedSkills({
  categories,
  filter,
  compact = false,
}: RoleGroupedSkillsProps) {
  const visible = categories.filter((category) =>
    skillCategoryMatchesRole(category.roles, filter)
  );

  return (
    <div className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
      {visible.map((category) => (
        <div key={category.id} className="hud-panel rounded-xl p-5">
          <h3 className="text-base font-semibold text-slate-100">{category.title}</h3>
          <p className="mt-1 text-xs text-slate-400">{category.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {category.items.map((skill) => (
              <li
                key={skill.name}
                className="rounded-md border border-sky-400/20 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-200"
              >
                {skill.name}
                <span className="ml-1.5 font-mono text-[10px] text-cyan-400/80">{skill.level}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
