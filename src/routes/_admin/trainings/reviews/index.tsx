import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { GraduationCap, Speech, UserRoundPlus, Wallet } from "lucide-react";
import { PageHeader } from "@/components/site";
import { Button } from "@/components/ui/button";
import { usePendingContentReviews, useCreateAdminContentReview } from "@/stores/useContentReviewsStore";
import type { ContentReviewDecision, PendingReviewsParams } from "@/data/contentReviews";
import { SITE } from "@/data/site";
import {
  REVIEW_SORT_OPTIONS,
  ReviewDecisionDialog,
  ReviewGroups,
  ReviewsToolbar,
  type ReviewTarget,
} from "@/components/pages/trainings/reviews";
import { getAdminListPage, getAdminListString, useAdminListFilters } from "@/lib/filters/list";

export const Route = createFileRoute("/_admin/trainings/reviews/")({
  head: () => ({
    meta: [
      { title: `Soumissions en attente | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminContentReviews,
});

function AdminContentReviews() {
  const navigate = useNavigate();
  const listFilters = useAdminListFilters("content-reviews");
  const search = getAdminListString(listFilters.values, "query");
  const sortByValue = getAdminListString(listFilters.values, "sort_by", "created_at");
  const sortByValues = Object.keys(REVIEW_SORT_OPTIONS) as NonNullable<PendingReviewsParams["sort_by"]>[];
  const sortBy = sortByValues.find((value) => value === sortByValue) ?? "created_at";
  const sortOrderValue = getAdminListString(listFilters.values, "sort_order", "desc");
  const sortOrder = sortOrderValue === "asc" ? "asc" : "desc";
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "per_page", 15);

  const { trainingGroups, meta, isLoading } = usePendingContentReviews({
    query: search || undefined,
    sort_by: sortBy,
    sort_order: sortOrder,
    per_page: perPage,
    page,
  });
  const reviewMutation = useCreateAdminContentReview();
  const [dialog, setDialog] = useState<{
    open: boolean;
    target?: ReviewTarget;
    decision?: ContentReviewDecision;
  }>({ open: false });
  const [comment, setComment] = useState("");

  const openReview = (target: ReviewTarget, decision: ContentReviewDecision) => {
    setComment("");
    setDialog({ open: true, target, decision });
  };

  const submitReview = () => {
    if (!dialog.target || !dialog.decision) return;
    reviewMutation.mutate(
      {
        reviewable_type: dialog.target.type,
        reviewable_id: dialog.target.id,
        decision: dialog.decision,
        comment: comment.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success(dialog.decision === "approved" ? "Contenu approuvé" : "Contenu rejeté");
          setDialog({ open: false });
        },
        onError: (error) => toast.error(error instanceof Error ? error.message : "Erreur lors de l'enregistrement de la décision"),
      },
    );
  };

  const totalModules = trainingGroups.reduce((total, group) => total + group.modules.length, 0);
  const totalLessons = trainingGroups.reduce(
    (total, group) => total + group.modules.reduce((moduleTotal, module) => moduleTotal + module.lessons.length, 0),
    0,
  );
  const totalQuizzes = trainingGroups.reduce(
    (total, group) =>
      total +
      group.modules.reduce(
        (moduleTotal, module) =>
          moduleTotal +
          module.lessons.reduce(
            (lessonTotal, lesson) => lessonTotal + (lesson.quiz?.status === "pending_review" ? 1 : 0),
            0,
          ),
        0,
      ),
    0,
  );

  return (
    <>
      <PageHeader
        title="Soumissions en attente"
        description="Modules, leçons et quiz créés par les instructeurs en attente de validation, groupés par formation."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/catalogs" })}><GraduationCap className="h-4 w-4" /> Catalogue des formations</Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/registrations" })}><UserRoundPlus className="h-4 w-4" /> Inscriptions</Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/sessions" })}><Speech className="h-4 w-4" /> Sessions</Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/payments" })}><Wallet className="h-4 w-4" /> Paiements</Button>
          </div>
        }
      />
      <ReviewsToolbar
        search={search}
        sortBy={sortBy}
        sortOrder={sortOrder}
        totalModules={totalModules}
        totalLessons={totalLessons}
        totalQuizzes={totalQuizzes}
        totalTrainings={meta?.total}
        onSearch={(query) => listFilters.update({ query: query || undefined })}
        onSortByChange={(value) => listFilters.update({ sort_by: value })}
        onToggleSortOrder={() => listFilters.update({ sort_order: sortOrder === "asc" ? "desc" : "asc" })}
      />
      <ReviewGroups
        groups={trainingGroups}
        isLoading={isLoading}
        meta={meta}
        page={page}
        onPageChange={(nextPage) => listFilters.update({ page: nextPage })}
        onReview={openReview}
      />
      <ReviewDecisionDialog
        open={dialog.open}
        target={dialog.target}
        decision={dialog.decision}
        comment={comment}
        isPending={reviewMutation.isPending}
        onCommentChange={setComment}
        onOpenChange={(open) => setDialog({ open })}
        onSubmit={submitReview}
      />
    </>
  );
}
