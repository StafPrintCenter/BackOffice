import { CalendarDays, Gavel, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPostDate } from "@/data/community";
import type { APIReport } from "@/data/communityAdmin";
import {
  EscalatedBadge,
  ReportLevelBadge,
  ReportReasonBadge,
  ReportStatusBadge,
  TargetTypeBadge,
} from "./ReportBadges";

export function ReportDetailHeader({
  report,
  onResolve,
}: {
  report: APIReport;
  onResolve: () => void;
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      <div className="absolute inset-y-0 left-0 w-1 bg-primary" />
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <ReportStatusBadge status={report.status} />
              <ReportReasonBadge reason={report.reason} />
              <TargetTypeBadge type={report.target.type} />
              <ReportLevelBadge level={report.level} />
              {report.escalation != null && <EscalatedBadge />}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Modération de la communauté
              </p>
              <h1 className="mt-1 break-all font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Signalement <span className="text-muted-foreground">#{report.id}</span>
              </h1>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-3 md:items-end">
          <div className="flex items-center gap-2 rounded-xl border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-primary" />
            <span>
              Reçu le{" "}
              <b className="font-semibold text-foreground">{formatPostDate(report.reportedAt)}</b>
            </span>
          </div>
          {report.status === "pending" && (
            <Button className="w-full md:w-auto" onClick={onResolve}>
              <Gavel className="mr-1.5 h-4 w-4" /> Traiter le signalement
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
