import { Calendar, CheckCircle2, FolderKanban, ShieldCheck, ShieldOff, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getContentCreator, getContentStatusBadgeClass, getContentStatusLabel } from "@/data/trainingModules";
import type { ContentReviewDecision, PendingReviewModule } from "@/data/contentReviews";
import type { ReviewTarget } from "./DecisionDialog";
import { formatReviewDate } from "../../../../lib/formatDate";
import { ReviewLessonCard } from "./LessonCard";

export function ReviewModuleCard({
  module,
  onReview,
}: {
  module: PendingReviewModule;
  onReview: (target: ReviewTarget, decision: ContentReviewDecision) => void;
}) {
  const creator = getContentCreator(module.createdByAdmin, module.createdByInstructor);
  const target = { type: "module" as const, id: module.id, title: module.title };

  return (
    <div className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <FolderKanban className="h-4 w-4 shrink-0 text-primary" />
            <span className="font-semibold">{module.title}</span>
            <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getContentStatusBadgeClass(module.status)}`}>{getContentStatusLabel(module.status)}</span>
            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${module.isEnabled ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>
              {module.isEnabled ? <ShieldCheck className="h-2.5 w-2.5" /> : <ShieldOff className="h-2.5 w-2.5" />}
              {module.isEnabled ? "Activé" : "Désactivé"}
            </span>
          </div>
          {module.description && <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2 pl-6">{module.description}</p>}
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground pl-6">
            <span>{module.lessons.length} leçon{module.lessons.length !== 1 ? "s" : ""} · Ordre {module.sortOrder}</span>
            {creator && <span>Soumis par {creator.label} ({creator.role === "admin" ? "Admin" : "Instructeur"})</span>}
            <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatReviewDate(module.createdAt)}</span>
          </div>
        </div>
        {module.status === "pending_review" && (
          <div className="flex shrink-0 gap-2">
            <Button size="sm" onClick={() => onReview(target, "approved")}><CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Approuver Module</Button>
            <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10" onClick={() => onReview(target, "rejected")}><XCircle className="h-3.5 w-3.5 mr-1" /> Rejeter Module</Button>
          </div>
        )}
      </div>

      {module.lessons.length > 0 && (
        <div className="mt-3 space-y-3 border-l-2 border-primary/20 pl-4 ml-2">
          {module.lessons.map((lesson) => <ReviewLessonCard key={lesson.id} lesson={lesson} onReview={onReview} />)}
        </div>
      )}
    </div>
  );
}
