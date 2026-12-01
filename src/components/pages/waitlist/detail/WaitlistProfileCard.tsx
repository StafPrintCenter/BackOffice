import { Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { APIAdminWaitlistEntry } from "@/data/waitlist";
import { getWaitlistPlatformBadge, getWaitlistPlatformLabel } from "@/data/waitlist";

export function WaitlistProfileCard({
  entry,
  copied,
  onCopyEmail,
}: {
  entry: APIAdminWaitlistEntry;
  copied: boolean;
  onCopyEmail: () => void;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Candidat / Prospect</span>
          <h1 className="mt-1 break-all font-display text-2xl font-bold tracking-tight">{entry.email}</h1>
        </div>
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getWaitlistPlatformBadge(entry.platformName)}`}>
          {getWaitlistPlatformLabel(entry.platformName)}
        </span>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-6">
        <Button asChild size="sm">
          <a href={`mailto:${entry.email}`}><Mail className="mr-1.5 size-4" /> Contacter par email</a>
        </Button>
        <Button variant="outline" size="sm" onClick={onCopyEmail}>
          {copied ? <Check className="mr-1.5 size-4 text-emerald-500" /> : <Copy className="mr-1.5 size-4" />}
          {copied ? "Email copié" : "Copier l'email"}
        </Button>
      </div>
    </section>
  );
}
