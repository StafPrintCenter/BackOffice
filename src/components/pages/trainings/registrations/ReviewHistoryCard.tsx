import { Clock, UserCheck } from "lucide-react";
import type { useAdminTrainingRegistrationDetail } from "@/stores/useTrainingRegistrationsStore";

type Registration = NonNullable<ReturnType<typeof useAdminTrainingRegistrationDetail>["item"]>;

export function RegistrationReviewHistoryCard({ registration }: { registration: Registration }) {
  if (!registration.reviewedBy && !registration.reviewedAt) return null;
  return (
    <div className="rounded-2xl border bg-muted/20 p-4 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-3">
      {registration.reviewedBy && <div className="flex items-center gap-1.5"><UserCheck className="h-4 w-4 text-primary" /><span>Dernière révision par : <b className="text-foreground">{registration.reviewedBy}</b></span></div>}
      {registration.reviewedAt && <div className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /><span>Le : <b className="text-foreground">{new Date(registration.reviewedAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</b></span></div>}
    </div>
  );
}
