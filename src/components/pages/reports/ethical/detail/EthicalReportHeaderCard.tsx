import { Mail } from "lucide-react";
import type { APIAdminEthicalReport } from "@/data/reports";
import { REPORT_STATUS_BADGES, REPORT_STATUS_LABELS } from "@/data/reports";

export function EthicalReportHeaderCard({ report }: { report: APIAdminEthicalReport }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <code className="rounded bg-muted px-2.5 py-1 font-mono text-xs font-semibold">{report.trackingCode}</code>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REPORT_STATUS_BADGES[report.status]}`}>
            {REPORT_STATUS_LABELS[report.status]}
          </span>
          {report.anonymous && <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">Anonyme</span>}
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold">{report.category}</h1>
        {!report.anonymous && report.contact && (
          <a href={`mailto:${report.contact}`} className="mt-1 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
            <Mail className="h-3.5 w-3.5" /> {report.contact}
          </a>
        )}
      </div>
    </section>
  );
}
