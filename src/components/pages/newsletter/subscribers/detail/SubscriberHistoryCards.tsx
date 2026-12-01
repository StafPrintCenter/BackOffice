import { Ban, Calendar, Clock, FileText, ShieldAlert, UserX } from "lucide-react";
import type { ReactNode } from "react";
import type { APIAdminNewsletterSubscriberDetail } from "@/data/newsletterSubscriber";
import { formatShortDate } from "@/lib/formatDate";

export function SubscriberHistoryCards({ subscriber }: { subscriber: APIAdminNewsletterSubscriberDetail }) {
  return (
    <>
      {subscriber.isBlocked && subscriber.blockedReason && (
        <section className="space-y-2 rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
          <div className="flex items-center gap-2 font-display text-base font-semibold text-destructive">
            <ShieldAlert className="h-5 w-5" /> Raison du blocage
          </div>
          <p className="whitespace-pre-wrap rounded-xl border border-destructive/20 bg-background/60 p-3.5 text-sm leading-relaxed text-foreground">
            {subscriber.blockedReason}
          </p>
        </section>
      )}
      {subscriber.notes && (
        <section className="space-y-3 rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-2 border-b pb-3 font-display text-base font-semibold">
            <FileText className="h-4 w-4 text-primary" /> Notes internes
          </div>
          <p className="whitespace-pre-wrap rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
            {subscriber.notes}
          </p>
        </section>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <HistoryCard icon={<Calendar className="h-3.5 w-3.5 text-primary" />} label="Abonné le" value={subscriber.subscribedAt} />
        {subscriber.unsubscribedAt && (
          <HistoryCard icon={<UserX className="h-3.5 w-3.5 text-amber-600" />} label="Désabonné le" value={subscriber.unsubscribedAt} />
        )}
        {subscriber.blockedAt && (
          <HistoryCard icon={<Ban className="h-3.5 w-3.5 text-destructive" />} label="Bloqué le" value={subscriber.blockedAt} />
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          <span>Créé le : <b className="text-foreground">{formatShortDate(subscriber.createdAt)}</b></span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          <span>Dernière modification : <b className="text-foreground">{formatShortDate(subscriber.updatedAt)}</b></span>
        </div>
      </div>
    </>
  );
}

function HistoryCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-card p-4">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon} {label}
      </div>
      <div className="text-sm font-semibold text-foreground">{formatShortDate(value)}</div>
    </div>
  );
}
