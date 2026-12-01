import { Mail } from "lucide-react";
import type { APIAdminReport } from "@/data/reports";
import { REPORT_STATUS_BADGES, REPORT_STATUS_LABELS, getReportReasonLabel } from "@/data/reports";

export function ReportHeaderCard({ report }: { report: APIAdminReport }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
      <div>
        <div className="flex items-center gap-2">
          <code className="rounded bg-muted px-2.5 py-1 font-mono text-xs font-semibold">#{report.id}</code>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REPORT_STATUS_BADGES[report.status]}`}>
            {REPORT_STATUS_LABELS[report.status]}
          </span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold">{getReportReasonLabel(report.reason)}</h1>
        {report.reporterEmail && (
          <a href={`mailto:${report.reporterEmail}`} className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
            <Mail className="h-3.5 w-3.5" /> {report.reporterEmail}
          </a>
        )}
      </div>
    </section>
  );
}
