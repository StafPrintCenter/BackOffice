import { Mail, ShieldAlert, ShieldCheck, User } from "lucide-react";
import type { APIAdminReviewResponseDetail } from "@/data/reviewResponses";
import { REVIEW_PUBLICATION_STATUS_BADGES, REVIEW_PUBLICATION_STATUS_LABELS } from "@/data/reviewResponses";

export function ResponseHeaderCard({ response }: { response: APIAdminReviewResponseDetail }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
      <div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REVIEW_PUBLICATION_STATUS_BADGES[response.publicationStatus] ?? "bg-muted text-muted-foreground"}`}>
            {REVIEW_PUBLICATION_STATUS_LABELS[response.publicationStatus] ?? response.publicationStatus}
          </span>
          <span className="text-xs text-muted-foreground">• ID: {response.id.slice(0, 8)}</span>
        </div>
        <h1 className="mt-2 flex items-center gap-2 font-display text-2xl font-bold">
          <User className="h-5 w-5 text-muted-foreground" /> {response.clientName || "Client anonyme"}
        </h1>
        {response.clientEmail && (
          <a href={`mailto:${response.clientEmail}`} className="mt-1 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
            <Mail className="h-3.5 w-3.5" /> {response.clientEmail}
          </a>
        )}
      </div>
      <div className="flex items-center gap-2 rounded-xl border bg-muted/30 px-4 py-2 text-xs">
        {response.allowPublication ? (
          <div className="flex items-center gap-1.5 font-medium text-emerald-600">
            <ShieldCheck className="h-4 w-4" /> Autorisation de publication accordée
          </div>
        ) : (
          <div className="flex items-center gap-1.5 font-medium text-amber-600">
            <ShieldAlert className="h-4 w-4" /> Publication non autorisée
          </div>
        )}
      </div>
    </section>
  );
}
