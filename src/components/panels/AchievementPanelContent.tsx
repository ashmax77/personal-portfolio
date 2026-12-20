import { Award } from "lucide-react";
import AchievementProofLink from "@/components/achievements/AchievementProofLink";
import { achievements, schoolAchievements } from "@/content/achievements";
import type { AchievementItem } from "@/types/portfolio";

function AchievementCards({ items }: { items: AchievementItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-xl border border-sky-400/20 bg-slate-950/60 p-4"
        >
          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 uppercase text-amber-300">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {item.category}
            </span>
            <span className="text-slate-400">{item.date}</span>
          </div>

          <h3 className="mt-1.5 font-semibold text-slate-100">{item.title}</h3>
          <p className="text-xs text-sky-300">{item.issuer}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>

          {item.credentialUrl && <AchievementProofLink href={item.credentialUrl} />}
        </article>
      ))}
    </div>
  );
}

export default function AchievementPanelContent() {
  return (
    <div className="space-y-5">
      <section className="space-y-3">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">University</h3>
        <AchievementCards items={achievements} />
      </section>
      <section className="space-y-3">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">School</h3>
        <AchievementCards items={schoolAchievements} />
      </section>
    </div>
  );
}
