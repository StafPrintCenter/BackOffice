import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ContentReviewDecision, PendingReviewTrainingGroup } from "@/data/contentReviews";
import type { ReviewTarget } from "./DecisionDialog";
import { ReviewTrainingGroupCard } from "./TrainingGroupCard";

interface Props {
  groups: PendingReviewTrainingGroup[];
  isLoading: boolean;
  meta: {
    currentPage: number;
    lastPage: number;
    from: number | null;
    to: number | null;
    total: number;
  } | null;
  page: number;
  onPageChange: (page: number) => void;
  onReview: (target: ReviewTarget, decision: ContentReviewDecision) => void;
}

export function ReviewGroups({ groups, isLoading, meta, page, onPageChange, onReview }: Props) {
  if (isLoading) {
    return <div className="flex items-center justify-center py-24 text-muted-foreground"><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...</div>;
  }
  if (groups.length === 0) {
    return <div className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">Aucune soumission en attente pour le moment.</div>;
  }

  return (
    <div className="space-y-6">
      {groups.map((group) => <ReviewTrainingGroupCard key={group.training.id} group={group} onReview={onReview} />)}
      {meta && meta.lastPage > 1 && (
        <div className="flex items-center justify-between border-t pt-4">
          <span className="text-xs text-muted-foreground">{meta.from}–{meta.to} sur {meta.total}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={meta.currentPage <= 1} onClick={() => onPageChange(Math.max(1, page - 1))}><ChevronLeft className="mr-1 h-4 w-4" /> Précédent</Button>
            <Button variant="outline" size="sm" disabled={meta.currentPage >= meta.lastPage} onClick={() => onPageChange(page + 1)}>Suivant <ChevronRight className="ml-1 h-4 w-4" /></Button>
          </div>
        </div>
      )}
    </div>
  );
}
