import { Layers } from "lucide-react";
import type { APIAdminWaitlistEntry } from "@/data/waitlist";
import { getWaitlistPlatformLabel } from "@/data/waitlist";

export function WaitlistPlatformCard({ platformName }: { platformName: APIAdminWaitlistEntry["platformName"] }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Layers className="size-4 text-primary" /> Plateforme demandée
      </div>
      <div className="mt-4 rounded-xl border bg-muted/40 p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Espace</div>
        <div className="mt-1 font-semibold text-foreground">{getWaitlistPlatformLabel(platformName)}</div>
        <div className="mt-1 font-mono text-xs text-muted-foreground">Code: {platformName}</div>
      </div>
    </section>
  );
}
