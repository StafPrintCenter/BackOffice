import { Ban, Mail, Tag, User, UserCheck, UserX } from "lucide-react";
import type { APIAdminNewsletterSubscriberDetail } from "@/data/newsletterSubscriber";
import { getNewsletterSubscriberSourceLabel } from "@/data/newsletterSubscriber";
import { initials } from "@/components/site/UserAvatar";

export function SubscriberProfileCard({ subscriber }: { subscriber: APIAdminNewsletterSubscriberDetail }) {
  const displayName = `${subscriber.firstName ?? ""} ${subscriber.lastName ?? ""}`.trim();
  const categories = subscriber.categories ?? [];

  return (
    <section className="rounded-2xl border bg-card p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 font-display text-xl font-bold text-primary">
            {initials(displayName || subscriber.email || "A")}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {displayName || "Abonné sans nom"}
            </h1>
            <a href={`mailto:${subscriber.email}`} className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
              <Mail className="h-3.5 w-3.5" /> {subscriber.email}
            </a>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              <span>Source : {getNewsletterSubscriberSourceLabel(subscriber.source)}</span>
            </div>
          </div>
        </div>
        <div>
          {subscriber.isBlocked ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
              <Ban className="h-3.5 w-3.5" /> Bloqué
            </span>
          ) : subscriber.isActive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
              <UserCheck className="h-3.5 w-3.5" /> Actif
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              <UserX className="h-3.5 w-3.5" /> Désabonné
            </span>
          )}
        </div>
      </div>
      <div className="mt-6">
        <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Tag className="h-3.5 w-3.5 text-primary" /> Catégories d'intérêt
        </div>
        {categories.length === 0 ? (
          <p className="text-xs italic text-muted-foreground">Aucune catégorie sélectionnée</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <span key={category.id} className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-foreground">
                {category.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
