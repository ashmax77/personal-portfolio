import type { Metadata } from "next";
import PageShell from "@/components/common/PageShell";
import AboutPanelContent from "@/components/panels/AboutPanelContent";
import SkillsArchive from "@/components/skills/SkillsArchive";
import { education } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: "Profile, engineering focus, education, and technical skills of Ashen Imalsha.",
};

export default function AboutPage() {
  return (
    <PageShell eyebrow="HQ-01 // ABOUT & SKILLS">
      <div className="space-y-8">
        <section className="hud-panel-strong rounded-2xl p-6 sm:p-8">
          <h1 className="mb-5 font-mono text-xs tracking-[0.2em] text-cyan-400">
            DEVELOPER PROFILE
          </h1>
          <AboutPanelContent />
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-400">TECHNICAL STACK</h2>
          <SkillsArchive />
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-400">EDUCATION</h2>
          {education.map((item) => (
            <div key={item.id} className="hud-panel rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-100">{item.degree}</h3>
                <span className="font-mono text-xs text-cyan-300">{item.period}</span>
              </div>
              <p className="mt-0.5 text-sm text-sky-300">{item.institution}</p>
              {item.cgpa && (
                <p className="mt-1 font-mono text-xs text-slate-300">CGPA {item.cgpa}</p>
              )}
              {item.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-300">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
