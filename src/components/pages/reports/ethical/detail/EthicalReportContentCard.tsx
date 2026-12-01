import { Calendar, FileText, ShieldCheck, UserRound } from "lucide-react";
import type { APIAdminEthicalReport } from "@/data/reports";
import { formatShortDate } from "@/lib/formatDate";

export function EthicalReportContentCard({ report }: { report: APIAdminEthicalReport }) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <h2 className="flex items-center gap-2 border-b pb-3 font-display text-lg font-semibold">
        <FileText className="h-5 w-5 text-primary" /> Détails du signalement
      </h2>
      <div className="grid gap-3 rounded-xl border bg-muted/30 p-3 text-xs text-muted-foreground sm:grid-cols-2">
        <div className="flex items-center gap-2"><UserRound className="h-4 w-4 text-primary" /><span>Personne concernée : <b className="text-foreground">{report.concerned || "-"}</b></span></div>
        <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /><span>Période des faits : <b className="text-foreground">{report.occurrencePeriod || "-"}</b></span></div>
        <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /><span>Reçu le : <b className="text-foreground">{formatShortDate(report.createdAt)}</b></span></div>
        <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /><span>Déclaration de bonne foi : <b className="text-foreground">{report.goodFaith ? "Oui" : "Non"}</b></span></div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Description</h3>
        <div className="whitespace-pre-wrap rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">{report.description || "Aucune description fournie."}</div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Éléments de preuve</h3>
        <div className="wrap-break-word whitespace-pre-wrap rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">{report.evidence || "Aucun élément de preuve fourni."}</div>
      </div>
    </section>
  );
}
