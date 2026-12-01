import { BarChart3 } from "lucide-react";
import type { AdminReviewFormAnalytics } from "@/data/reviewsForms";
import { REVIEW_QUESTION_TYPE_LABELS, getReviewQuestionTypeBadge } from "@/data/reviewsForms";
import { SectionHeader } from "./SectionHeader";

export function ReviewFormAnalyticsCard({
  analytics,
  isOpen,
  onToggle,
}: {
  analytics?: AdminReviewFormAnalytics | null;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6">
      <SectionHeader icon={BarChart3} title="Analyses" isOpen={isOpen} onToggle={onToggle} />
      {isOpen && (analytics ? (
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">{analytics.totalResponses} réponse{analytics.totalResponses > 1 ? "s" : ""} au total</div>
          <div className="divide-y rounded-lg border">
            {analytics.questions.map((question) => (
              <div key={question.questionId} className="flex items-center justify-between p-3 text-sm">
                <div>
                  <div className="font-medium">{question.title}</div>
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getReviewQuestionTypeBadge(question.type)}`}>
                    {REVIEW_QUESTION_TYPE_LABELS[question.type] ?? question.type}
                  </span>
                </div>
                <span className="text-sm font-semibold text-primary">{question.responses}</span>
              </div>
            ))}
          </div>
        </div>
      ) : <div className="text-sm text-muted-foreground">Chargement des analyses...</div>)}
    </section>
  );
}
