import type { APIAdminWaitlistEntry } from "@/data/waitlist";

export function WaitlistContactCard({ entry }: { entry: APIAdminWaitlistEntry }) {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="font-semibold text-foreground">Coordonnées</h2>
      <dl className="mt-4 divide-y divide-border text-sm">
        <div className="flex justify-between py-3">
          <dt className="text-muted-foreground">Adresse Email</dt>
          <dd className="font-medium text-foreground">{entry.email}</dd>
        </div>
        <div className="flex justify-between py-3">
          <dt className="text-muted-foreground">Identifiant Unique</dt>
          <dd className="font-mono text-xs text-muted-foreground">{entry.id}</dd>
        </div>
      </dl>
    </section>
  );
}
