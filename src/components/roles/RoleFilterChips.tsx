"use client";

import { ROLE_LABELS, SPECIALIST_ROLES, type RoleFilter } from "@/lib/roles";

type RoleFilterChipsProps = {
  value: RoleFilter;
  onChange: (next: RoleFilter) => void;
};

const FILTERS: { id: RoleFilter; label: string }[] = [
  { id: "all", label: "All" },
  ...SPECIALIST_ROLES.map((role) => ({ id: role, label: ROLE_LABELS[role] })),
];

export default function RoleFilterChips({ value, onChange }: RoleFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by role">
      {FILTERS.map((filter) => {
        const selected = value === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(filter.id)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-cyan-400 ${
              selected
                ? "border-cyan-300/70 bg-cyan-400/20 text-cyan-50"
                : "border-sky-400/25 bg-slate-950/60 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-100"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
