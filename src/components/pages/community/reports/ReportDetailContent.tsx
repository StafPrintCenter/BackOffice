import { CircleCheck, Flag, MessageSquareText } from "lucide-react";
import { formatPostDate } from "@/data/community";
import { RESOLUTION_LABELS, type APIReport } from "@/data/communityAdmin";
import { ReportTarget } from "./ReportTarget";

export function ReportDetailContent({ report }: { report: APIReport }) {
  return (
    <div className="space-y-6 lg:col-span-2">
      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageSquareText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display font-semibold">Contenu signalé</h2>
            <p className="text-xs text-muted-foreground">
              {report.target.type === "comment"
                ? "Commentaire de la communauté"
                : "Publication de la communauté"}
            </p>
          </div>
        </div>
        <ReportTarget target={report.target} full />
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3 border-b pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <Flag className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display font-semibold">Motif du signalement</h2>
            <p className="text-xs text-muted-foreground">Informations communiquées par le membre</p>
          </div>
        </div>
        {report.details ? (
          <blockquote className="border-l-2 border-amber-500/50 pl-4 text-sm leading-relaxed text-foreground">
            {report.details}
          </blockquote>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            Aucun détail complémentaire n’a été fourni.
          </p>
        )}
      </section>

      {report.resolution && (
        <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div className="space-y-1">
              <h2 className="font-display font-semibold text-emerald-800 dark:text-emerald-400">
                {RESOLUTION_LABELS[report.resolution.action] ?? report.resolution.action}
              </h2>
              <p className="text-sm text-muted-foreground">
                {report.resolution.by && (
                  <>
                    Traité par{" "}
                    <b className="font-medium text-foreground">{report.resolution.by.name}</b>{" "}
                    ·{" "}
                  </>
                )}
                {formatPostDate(report.resolution.at)}
              </p>
              {report.resolution.note && (
                <p className="pt-2 text-sm text-foreground">{report.resolution.note}</p>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
