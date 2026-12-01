import { Clock } from "lucide-react";
import type { APIAdminReviewInvitation } from "@/data/reviewInvitations";

export function InvitationDatesCard({ createdAt, expiresAt }: Pick<APIAdminReviewInvitation, "createdAt" | "expiresAt">) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Clock className="size-4 text-primary" /> Horodatage
      </div>
      <div className="mt-4 space-y-4 text-xs">
        <DateItem label="Date de création" value={createdAt} />
        <DateItem label="Date d'expiration" value={expiresAt ? expiresAt : "-"} />
      </div>
    </section>
  );
}

function DateItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 border-t pt-3 first:border-t-0 first:pt-0">
      <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div>
        <span className="block font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground">{value === "-" ? value : new Date(value).toLocaleString()}</span>
      </div>
    </div>
  );
}
