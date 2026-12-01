import { Calendar, ExternalLink, FileText, Folder, MessageSquare, Star } from "lucide-react";
import type { APIAdminReviewResponseDetail } from "@/data/reviewResponses";
import type { AdminReviewFormQuestion } from "@/data/reviewsForms";
import { REVIEW_QUESTION_TYPE_BADGES, REVIEW_QUESTION_TYPE_LABELS } from "@/data/reviewsForms";
import { formatShortDate } from "@/lib/formatDate";

export function ResponseAnswersCard({
  response,
  questions,
}: {
  response: APIAdminReviewResponseDetail;
  questions: AdminReviewFormQuestion[];
}) {
  const formatAnswer = (value: unknown, questionType?: string) => {
    if (value === null || value === undefined || value === "") {
      return <span className="text-muted-foreground italic">- Non renseigné -</span>;
    }
    if (questionType === "rating" && typeof value === "number") {
      return <div className="flex items-center gap-1 font-semibold text-amber-500"><span>{value}</span><Star className="h-4 w-4 fill-amber-400 text-amber-400" /></div>;
    }
    if (typeof value === "boolean") {
      return <span className={`font-medium ${value ? "text-emerald-600" : "text-rose-600"}`}>{value ? "Oui" : "Non"}</span>;
    }
    if (Array.isArray(value)) {
      return (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {value.map((item, index) => <span key={index} className="inline-flex items-center rounded-md border bg-background px-2 py-0.5 text-xs font-medium">{String(item)}</span>)}
        </div>
      );
    }
    const stringValue = String(value);
    if (stringValue.startsWith("http://") || stringValue.startsWith("https://")) {
      return <a href={stringValue} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">Voir la pièce jointe / lien <ExternalLink className="h-3.5 w-3.5" /></a>;
    }
    return <div className="whitespace-pre-wrap leading-relaxed">{stringValue}</div>;
  };

  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2 font-display text-lg font-semibold"><MessageSquare className="h-5 w-5 text-primary" /> Réponses au formulaire</div>
        <span className="text-xs text-muted-foreground">{Object.keys(response.answers).length} question(s)</span>
      </div>
      <div className="grid gap-3 rounded-xl border bg-muted/30 p-3 text-xs text-muted-foreground sm:grid-cols-2">
        <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /><span>Formulaire : <b className="text-foreground">{response.reviewForm}</b></span></div>
        <div className="flex items-center gap-2"><Folder className="h-4 w-4 text-primary" /><span>Projet : <b className="text-foreground">{response.project ?? response.projectName ?? "-"}</b></span></div>
        <div className="flex items-center gap-2 sm:col-span-2"><Calendar className="h-4 w-4 text-primary" /><span>Soumis le : <b className="text-foreground">{formatShortDate(response.submittedAt)}</b></span></div>
      </div>
      <div className="space-y-4 pt-2">
        {Object.entries(response.answers).map(([questionId, value]) => {
          const question = questions.find((item) => item.id === questionId);
          const type = question?.type ?? "";
          return (
            <div key={questionId} className="rounded-xl border bg-muted/40 p-4 transition-colors hover:border-border">
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="text-xs font-semibold text-foreground">{question?.title ?? questionId}</div>
                {type && <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${REVIEW_QUESTION_TYPE_BADGES[type] ?? "bg-muted text-muted-foreground"}`}>{REVIEW_QUESTION_TYPE_LABELS[type] ?? type}</span>}
              </div>
              <div className="text-sm text-foreground">{formatAnswer(value, type)}</div>
            </div>
          );
        })}
        {Object.keys(response.answers).length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">Aucune réponse enregistrée dans cette soumission.</p>}
      </div>
    </section>
  );
}
