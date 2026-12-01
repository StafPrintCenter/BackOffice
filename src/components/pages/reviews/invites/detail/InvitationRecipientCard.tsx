import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { APIAdminReviewInvitation } from "@/data/reviewInvitations";
import { REVIEW_INVITATION_STATUS_BADGES, REVIEW_INVITATION_STATUS_LABELS } from "@/data/reviewInvitations";

export function InvitationRecipientCard({
  invitation,
  copied,
  onCopy,
}: {
  invitation: APIAdminReviewInvitation;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Destinataire</span>
          <h1 className="mt-1 break-all font-display text-2xl font-bold tracking-tight">{invitation.clientName}</h1>
          <p className="text-sm text-muted-foreground">{invitation.clientEmail}</p>
        </div>
        <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${REVIEW_INVITATION_STATUS_BADGES[invitation.status] ?? "bg-muted text-muted-foreground"}`}>
          {REVIEW_INVITATION_STATUS_LABELS[invitation.status] ?? invitation.status}
        </span>
      </div>
      <div className="mt-6 rounded-xl border bg-muted/40 p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Lien d'invitation unique</div>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border bg-background p-2.5">
          <span className="truncate font-mono text-xs text-muted-foreground">{invitation.link}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
            onClick={onCopy}
            title="Copier le lien"
          >
            {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
          </Button>
        </div>
      </div>
    </section>
  );
}
