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
          <ul className="mt-4 space-y-3">
            {category.items.map((skill) => (
              <li key={skill.name}>
                <div className="mb-1 flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-200">{skill.name}</span>
                  <span className="font-mono text-[11px] text-cyan-300">{skill.confidence}</span>
                </div>
                <div
                  className="h-1.5 overflow-hidden rounded-full bg-slate-800"
                  role="progressbar"
                  aria-label={`${skill.name} confidence`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={skill.confidence}
                >
                  <div
                    className="h-full rounded-full bg-cyan-400/80"
                    style={{ width: `${skill.confidence}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
