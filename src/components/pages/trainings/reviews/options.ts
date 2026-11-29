import type { PendingReviewsParams } from "@/data/contentReviews";

export type ReviewSortBy = NonNullable<PendingReviewsParams["sort_by"]>;

export const REVIEW_SORT_OPTIONS: Record<ReviewSortBy, string> = {
  created_at: "Date de création",
  title: "Titre",
  updated_at: "Dernière modification",
};
