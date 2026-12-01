import { Calendar, MessageSquare, Tag } from "lucide-react";
import type { APIAdminContactDetail } from "@/data/contact";
import { formatShortDate } from "@/lib/formatDate";

export function MessageContentCard({ message }: { message: APIAdminContactDetail }) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center gap-2 border-b pb-3 font-display text-lg font-semibold">
        <MessageSquare className="h-5 w-5 text-primary" /> Contenu du message
      </div>
      <div className="grid gap-3 rounded-xl border bg-muted/30 p-3 text-xs text-muted-foreground sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <Tag className="h-4 w-4 text-primary" />
          <span>Service : <b className="text-foreground">{message.customService || message.service}</b></span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary" />
          <span>Reçu le : <b className="text-foreground">{formatShortDate(message.createdAt)}</b></span>
        </div>
      </div>
      <div className="whitespace-pre-wrap rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">
        {message.message}
      </div>
    </section>
  );
}
