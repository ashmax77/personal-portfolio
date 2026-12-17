import type { SpecialistRole } from "@/types/portfolio";

export type RoleCv = {
  role: SpecialistRole;
  label: string;
  summary: string;
  href: string;
  fileName: string;
};

export const roleCvs: RoleCv[] = [
  {
    role: "software",
    label: "Software Engineering",
    summary: "Full-stack internship CV",
    href: "/cv/ashen-imalsha-software-engineering-cv.pdf",
    fileName: "Ashen_Imalsha_Software_Engineering_CV.pdf",
  },
  {
    role: "ai",
    label: "AI Engineering",
    summary: "AI internship CV",
    href: "/cv/ashen-imalsha-ai-engineering-cv.pdf",
    fileName: "Ashen_Imalsha_AI_Engineering_CV.pdf",
  },
  {
    role: "ml",
    label: "ML Engineering",
    summary: "Machine learning internship CV",
    href: "/cv/ashen-imalsha-ml-engineering-cv.pdf",
    fileName: "Ashen_Imalsha_ML_Engineering_CV.pdf",
  },
];

export function cvDownloadHref(cv: RoleCv): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${cv.href}`;
}
