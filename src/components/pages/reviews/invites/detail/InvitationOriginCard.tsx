import { User } from "lucide-react";
import type { APIAdminReviewInvitation } from "@/data/reviewInvitations";

export function InvitationOriginCard({ createdBy }: { createdBy: APIAdminReviewInvitation["createdBy"] }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <User className="size-4 text-primary" /> Origine
      </div>
      <div className="mt-4 rounded-xl border bg-muted/40 p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Créé par</div>
        <div className="mt-1 font-semibold text-foreground">{createdBy}</div>
      </div>
    </section>
  );
}
