import { Award, Calendar, CheckCircle2, Clock, FileQuestion, Timer, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getContentCreator, getContentStatusBadgeClass, getContentStatusLabel, getLessonKindIcon, LESSON_KIND_LABELS } from "@/data/trainingModules";
import type { ContentReviewDecision, PendingReviewLesson } from "@/data/contentReviews";
import type { ReviewTarget } from "./DecisionDialog";
import { formatReviewDate } from "../../../../lib/formatDate";

type Props = {
  lesson: PendingReviewLesson;
  onReview: (target: ReviewTarget, decision: ContentReviewDecision) => void;
};

export function ReviewLessonCard({ lesson, onReview }: Props) {
  const LessonIcon = getLessonKindIcon(lesson.kind);
  const creator = getContentCreator(lesson.createdByAdmin, lesson.createdByInstructor);
  const quiz = lesson.quiz;
  const quizCreator = quiz ? getContentCreator(quiz.createdByAdmin, quiz.createdByInstructor) : null;

  return (
    <div className="rounded-lg border bg-muted/10 p-3 space-y-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded bg-background border text-primary shrink-0"><LessonIcon className="h-3.5 w-3.5" /></div>
            <span className="text-sm font-medium">{lesson.title}</span>
            {lesson.isMandatory && <span className="text-destructive text-xs font-bold" title="Obligatoire">*</span>}
            <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getContentStatusBadgeClass(lesson.status)}`}>{getContentStatusLabel(lesson.status)}</span>
          </div>
          {lesson.brief && <p className="mt-1 text-xs text-muted-foreground line-clamp-2 pl-7">{lesson.brief}</p>}
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground pl-7">
            <span className="font-medium text-foreground/80">{LESSON_KIND_LABELS[lesson.kind] ?? lesson.kind}</span>
            <span>· Ordre {lesson.sortOrder}</span>
            {lesson.durationMinutes != null && <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {lesson.durationMinutes} min</span>}
            {creator && <span>Soumise par {creator.label} ({creator.role === "admin" ? "Admin" : "Instructeur"})</span>}
            <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatReviewDate(lesson.createdAt)}</span>
          </div>
        </div>
        {lesson.status === "pending_review" && (
          <ReviewActions
            target={{ type: "lesson", id: lesson.id, title: lesson.title }}
            approveLabel="Approuver Leçon"
            rejectLabel="Rejeter Leçon"
            onReview={onReview}
          />
        )}
      </div>

      {quiz && (
        <div className="mt-2 ml-6 rounded-md border border-amber-500/30 bg-amber-500/5 p-2.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <FileQuestion className="h-4 w-4 text-amber-600 shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-900 dark:text-amber-300">Quiz associé ({quiz.mode})</span>
                <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getContentStatusBadgeClass(quiz.status)}`}>{getContentStatusLabel(quiz.status)}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground pl-6">
                {quiz.timeLimitSec != null && <span className="inline-flex items-center gap-1"><Timer className="h-3 w-3" /> {Math.round(quiz.timeLimitSec / 60)} min</span>}
                {quiz.passScore != null && <span className="inline-flex items-center gap-1"><Award className="h-3 w-3" /> Score requis : {quiz.passScore}%</span>}
                {quiz.maxAttempts != null && <span>{quiz.maxAttempts} tentative(s) max</span>}
                {quizCreator && <span>Créé par {quizCreator.label}</span>}
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatReviewDate(quiz.createdAt)}</span>
              </div>
            </div>
            {quiz.status === "pending_review" && (
              <ReviewActions
                target={{ type: "quiz", id: quiz.id, title: `Quiz de ${lesson.title}` }}
                approveLabel="Approuver Quiz"
                rejectLabel="Rejeter Quiz"
                onReview={onReview}
                compact
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewActions({
  target,
  approveLabel,
  rejectLabel,
  onReview,
  compact = false,
}: {
  target: ReviewTarget;
  approveLabel: string;
  rejectLabel: string;
  onReview: Props["onReview"];
  compact?: boolean;
}) {
  return (
    <div className={`flex shrink-0 gap-2 ${compact ? "gap-1.5" : ""}`}>
      <Button
        size="sm"
        className={compact ? "bg-amber-600 hover:bg-amber-700 text-white" : undefined}
        onClick={() => onReview(target, "approved")}
      >
        <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> {approveLabel}
      </Button>
      <Button
        size="sm"
        variant="outline"
        className={`text-destructive hover:bg-destructive/10 ${compact ? "border-amber-500/30" : ""}`}
        onClick={() => onReview(target, "rejected")}
      >
        <XCircle className="h-3.5 w-3.5 mr-1" /> {rejectLabel}
      </Button>
    </div>
  );
}
