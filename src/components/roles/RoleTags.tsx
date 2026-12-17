import { ROLE_LABELS } from "@/lib/roles";
import type { SpecialistRole } from "@/types/portfolio";

export default function RoleTags({ roles }: { roles: SpecialistRole[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Specialist roles">
      {roles.map((role) => (
        <li
          key={role}
          className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[11px] text-cyan-100"
        >
          {ROLE_LABELS[role]}
        </li>
      ))}
    </ul>
  );
}
