import { Clock } from "lucide-react";
import { formatShortDate } from "@/lib/formatDate";

export function EthicalResolutionInfoCard({
  resolvedBy,
  resolvedAt,
}: {
  resolvedBy: string | null;
  resolvedAt: string | null;
}) {
  if (!resolvedBy && !resolvedAt) return null;
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-xs text-muted-foreground">
      {resolvedBy && <span>Traité par : <b className="text-foreground">{resolvedBy}</b></span>}
      {resolvedAt && (
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-primary" /> Le : <b className="text-foreground">{formatShortDate(resolvedAt)}</b>
        </span>
      )}
    </section>
  );
}
