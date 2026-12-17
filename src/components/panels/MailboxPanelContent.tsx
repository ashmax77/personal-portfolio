import CvDownloads from "@/components/cv/CvDownloads";

export default function MailboxPanelContent() {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-slate-300">
        Three role CVs are in the mailbox beside Developer HQ. Pick the one that matches the
        conversation.
      </p>
      <CvDownloads compact />
    </div>
  );
}
