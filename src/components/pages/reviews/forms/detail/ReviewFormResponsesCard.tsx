import { Calendar, Eye, EyeOff, FolderOpen, Mail, User } from "lucide-react";
import type { AdminReviewFormAnalytics } from "@/data/reviewsForms";
import { getReviewPublicationStatusBadge, getReviewPublicationStatusLabel } from "@/data/reviewResponses";
import { SectionHeader } from "./SectionHeader";

export function ReviewFormResponsesCard({
  analytics,
  isOpen,
  getQuestionTitle,
  onToggle,
}: {
  analytics?: AdminReviewFormAnalytics | null;
  isOpen: boolean;
  getQuestionTitle: (questionId: string) => string;
  onToggle: () => void;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6">
      <SectionHeader icon={User} title="Réponses" isOpen={isOpen} onToggle={onToggle} />
      {isOpen && (!analytics ? (
        <div className="text-sm text-muted-foreground">Chargement des réponses...</div>
      ) : analytics.responses.length === 0 ? (
        <p className="text-sm text-muted-foreground">Aucune réponse pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {analytics.responses.map((response) => (
            <article key={response.id} className="rounded-xl border p-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3">
                <div>
                  <div className="flex items-center gap-1.5 font-medium"><User className="h-3.5 w-3.5 text-muted-foreground" /> {response.clientName}</div>
                  <a href={`mailto:${response.clientEmail}`} className="mt-0.5 flex items-center gap-1.5 text-xs text-primary hover:underline"><Mail className="h-3.5 w-3.5" /> {response.clientEmail}</a>
                  {response.projectName && <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><FolderOpen className="h-3.5 w-3.5" /> {response.projectName}</div>}
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getReviewPublicationStatusBadge(response.publicationStatus)}`}>
                    {getReviewPublicationStatusLabel(response.publicationStatus)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                    {response.allowPublication ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                    {response.allowPublication ? "Publication autorisée" : "Publication refusée"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground"><Calendar className="h-3 w-3" /> {new Date(response.submittedAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</span>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {Object.entries(response.answers).map(([questionId, answer]) => (
                  <div key={questionId} className="rounded-lg bg-muted/40 p-3 text-sm">
                    <div className="text-xs font-medium text-muted-foreground">{getQuestionTitle(questionId)}</div>
                    <div className="mt-1 whitespace-pre-wrap">{String(answer)}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      ))}
    </section>
  );
}
