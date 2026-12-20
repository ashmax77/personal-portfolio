import { ExternalLink } from "lucide-react";
import { withBasePath } from "@/lib/modelManifest";

export default function AchievementProofLink({ href }: { href: string }) {
  return (
    <a
      href={withBasePath(href)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-2 inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-100"
    >
      View proof
      <ExternalLink className="h-3 w-3" aria-hidden="true" />
    </a>
  );
}
