import { Clock, UserCheck } from "lucide-react";
import { formatShortDate } from "@/lib/formatDate";

export function ResolutionInfoCard({
  resolvedBy,
  resolvedAt,
}: {
  resolvedBy: string | null;
  resolvedAt: string | null;
}) {
  if (!resolvedBy && !resolvedAt) return null;
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-xs text-muted-foreground">
      {resolvedBy && (
        <div className="flex items-center gap-1.5">
          <UserCheck className="h-4 w-4 text-primary" />
          <span>Résolu par : <b className="text-foreground">{resolvedBy}</b></span>
        </div>
      )}
      {resolvedAt && (
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-primary" />
          <span>Le : <b className="text-foreground">{formatShortDate(resolvedAt)}</b></span>
        </div>
      )}
    </section>
  );
}
