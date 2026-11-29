import { Link } from "@tanstack/react-router";
import { ExternalLink, GraduationCap } from "lucide-react";
import { getTrainingLevelBadgeClass, getTrainingStatusBadgeClass, getTrainingStatusLabel } from "@/data/trainings";
import type { ContentReviewDecision, PendingReviewTrainingGroup } from "@/data/contentReviews";
import type { ReviewTarget } from "./DecisionDialog";
import { ReviewModuleCard } from "./ModuleCard";

export function ReviewTrainingGroupCard({
  group,
  onReview,
}: {
  group: PendingReviewTrainingGroup;
  onReview: (target: ReviewTarget, decision: ContentReviewDecision) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-l-4 bg-card" style={{ borderLeftColor: group.training.coverColor ?? undefined }}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/20 p-4">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 shrink-0 rounded-lg bg-primary/10 p-2 text-primary"><GraduationCap className="h-5 w-5" /></div>
          <div>
            <Link to="/trainings/catalogs/$id/manage" params={{ id: group.training.id }} className="group inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
              <span>{group.training.title}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" />
            </Link>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
              <span className={`inline-flex items-center rounded-full border px-2 py-0.5 font-medium ${getTrainingLevelBadgeClass(group.training.level)}`}>{group.training.level}</span>
              <span className={`inline-flex items-center rounded-full border px-2 py-0.5 font-medium ${getTrainingStatusBadgeClass(group.training.status)}`}>{getTrainingStatusLabel(group.training.status)}</span>
            </div>
          </div>
        </div>
        <span className="text-xs text-muted-foreground">{group.modules.length} module{group.modules.length !== 1 ? "s" : ""} dans cette section</span>
      </div>
      <div className="divide-y">
        {group.modules.map((module) => <ReviewModuleCard key={module.id} module={module} onReview={onReview} />)}
      </div>
    </div>
  );
}
