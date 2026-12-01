import { Clock, UserCheck } from "lucide-react";
import type { APIAdminContactDetail } from "@/data/contact";
import { formatShortDate } from "@/lib/formatDate";

export function HandledInfoCard({ message }: { message: APIAdminContactDetail }) {
  if (!message.handledBy && !message.handledAt) return null;

  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-xs text-muted-foreground">
      {message.handledBy && (
        <div className="flex items-center gap-1.5">
          <UserCheck className="h-4 w-4 text-primary" />
          <span>Traité par : <b className="text-foreground">{message.handledBy}</b></span>
        </div>
      )}
      {message.handledAt && (
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-primary" />
          <span>Le : <b className="text-foreground">{formatShortDate(message.handledAt)}</b></span>
        </div>
      )}
    </section>
  );
}
