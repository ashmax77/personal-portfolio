import { Download } from "lucide-react";
import { cvDownloadHref, roleCvs } from "@/content/cvs";

type CvDownloadsProps = {
  compact?: boolean;
};

export default function CvDownloads({ compact = false }: CvDownloadsProps) {
  return (
    <div className={compact ? "space-y-2" : "grid gap-3 sm:grid-cols-3"}>
      {roleCvs.map((cv) => (
        <a
          key={cv.role}
          href={cvDownloadHref(cv)}
          download={cv.fileName}
          className="group flex items-center justify-between gap-3 rounded-xl border border-sky-400/20 bg-slate-950/60 px-4 py-3 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 focus-visible:outline focus-visible:outline-cyan-400"
        >
          <span>
            <span className="block text-sm font-medium text-slate-50">{cv.label}</span>
            <span className="mt-0.5 block text-xs text-slate-400">{cv.summary}</span>
          </span>
          <Download
            className="h-4 w-4 shrink-0 text-cyan-300 transition-colors group-hover:text-cyan-100"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}
