import { Calendar, Clock } from "lucide-react";
import type { ReactNode } from "react";
import type { APIAdminWaitlistEntry } from "@/data/waitlist";
import { formatShortDate } from "@/lib/formatDate";

export function WaitlistTimestampsCard({ entry }: { entry: APIAdminWaitlistEntry }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Clock className="size-4 text-primary" /> Horodatage
      </div>
      <div className="mt-4 space-y-4 text-xs">
        <Timestamp icon={<Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />} label="Date d'inscription" value={entry.createdAt} />
        <Timestamp icon={<Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />} label="Dernière mise à jour" value={entry.updatedAt} />
      </div>
    </section>
  );
}

function Timestamp({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 border-t pt-3 first:border-t-0 first:pt-0">
      {icon}
      <div>
        <span className="block font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground">{formatShortDate(value)}</span>
      </div>
    </div>
  );
}
