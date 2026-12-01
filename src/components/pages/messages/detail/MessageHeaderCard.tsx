import { Mail } from "lucide-react";
import { CONTACT_STATUS_BADGES, CONTACT_STATUS_LABELS, type APIAdminContactDetail } from "@/data/contact";

export function MessageHeaderCard({ message }: { message: APIAdminContactDetail }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
      <div>
        <div className="flex items-center gap-2">
          <code className="rounded bg-muted px-2.5 py-1 font-mono text-xs font-semibold">{message.ticketNumber}</code>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${CONTACT_STATUS_BADGES[message.status]}`}>
            {CONTACT_STATUS_LABELS[message.status]}
          </span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold">{message.name}</h1>
        <a href={`mailto:${message.email}`} className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
          <Mail className="h-3.5 w-3.5" /> {message.email}
        </a>
      </div>
    </div>
  );
}
