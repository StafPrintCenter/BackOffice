import { UserRound } from "lucide-react";
import { AuthorRoleBadge } from "@/components/pages/community/shared";
import type { APIReport } from "@/data/communityAdmin";
import { ReportStatusBadge } from "./ReportBadges";

export function ReportDetailSidebar({ report }: { report: APIReport }) {
  return (
    <aside className="space-y-6">
      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="font-display font-semibold">Résumé</h2>
        <dl className="mt-4 divide-y">
          <div className="flex items-start justify-between gap-4 py-3 first:pt-0">
            <dt className="text-sm text-muted-foreground">Statut</dt>
            <dd>
              <ReportStatusBadge status={report.status} />
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-sm text-muted-foreground">Niveau</dt>
            <dd className="text-right text-sm font-medium">
              {report.level === "admin" ? "Administrateur" : "Formateurs"}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-sm text-muted-foreground">Type de contenu</dt>
            <dd className="text-right text-sm font-medium">
              {report.target.type === "comment" ? "Commentaire" : "Publication"}
            </dd>
          </div>
          {typeof report.reportsOnTarget === "number" && (
            <div className="flex items-start justify-between gap-4 py-3 last:pb-0">
              <dt className="text-sm text-muted-foreground">Signalements sur ce contenu</dt>
              <dd className="text-sm font-semibold tabular-nums">{report.reportsOnTarget}</dd>
            </div>
          )}
        </dl>
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <UserRound className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display font-semibold">Signalé par</h2>
            <p className="text-xs text-muted-foreground">Auteur du signalement</p>
          </div>
        </div>
        {report.reporter ? (
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/40 p-3">
            <span className="text-sm font-semibold">{report.reporter.name}</span>
            <AuthorRoleBadge role={report.reporter.role} />
          </div>
        ) : (
          <p className="rounded-xl bg-muted/40 p-3 text-sm text-muted-foreground">
            Membre non identifié
          </p>
        )}
      </section>
    </aside>
  );
}
