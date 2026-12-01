import { FileText } from "lucide-react";
import type { APIAdminReviewInvitation } from "@/data/reviewInvitations";

export function InvitationDetailsCard({ invitation }: { invitation: APIAdminReviewInvitation }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <FileText className="size-4 text-primary" /> Détails de l'invitation
      </div>
      <dl className="mt-4 divide-y divide-border text-sm">
        <Detail label="Formulaire" value={invitation.reviewForm} />
        <Detail label="Projet associé" value={invitation.project ?? invitation.projectName ?? "-"} />
        <Detail label="Réponses enregistrées" value={`${invitation.responsesCount} / ${invitation.maxResponses}`} />
      </dl>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  );
}
