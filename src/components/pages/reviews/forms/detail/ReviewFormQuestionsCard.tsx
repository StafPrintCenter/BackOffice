import { ArrowDown, ArrowUp, GripVertical, ListChecks, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdminReviewFormQuestion } from "@/data/reviewsForms";
import { REVIEW_QUESTION_TYPE_LABELS, getReviewQuestionTypeBadge } from "@/data/reviewsForms";
import { SectionHeader } from "./SectionHeader";

export function ReviewFormQuestionsCard({
  questions,
  isOpen,
  isReordering,
  onToggle,
  onCreate,
  onEdit,
  onDelete,
  onMove,
}: {
  questions: AdminReviewFormQuestion[];
  isOpen: boolean;
  isReordering: boolean;
  onToggle: () => void;
  onCreate: () => void;
  onEdit: (question: AdminReviewFormQuestion) => void;
  onDelete: (question: AdminReviewFormQuestion) => void;
  onMove: (index: number, direction: -1 | 1) => void;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6">
      <SectionHeader
        icon={ListChecks}
        title="Questions"
        isOpen={isOpen}
        onToggle={onToggle}
        action={<Button size="sm" variant="outline" onClick={onCreate}><Plus className="mr-1 h-4 w-4" /> Ajouter une question</Button>}
      />
      {isOpen && (
        questions.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucune question pour le moment.</p>
        ) : (
          <div className="space-y-2">
            {questions.map((question, index) => (
              <div key={question.id} className="flex items-center gap-2 rounded-lg border p-3 text-sm">
                <div className="flex flex-col text-muted-foreground">
                  <button type="button" onClick={() => onMove(index, -1)} disabled={index === 0 || isReordering} className="disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <GripVertical className="h-3.5 w-3.5" />
                  <button type="button" onClick={() => onMove(index, 1)} disabled={index === questions.length - 1 || isReordering} className="disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium">{question.title}{question.isRequired && <span className="ml-1 text-destructive">*</span>}</span>
                    <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getReviewQuestionTypeBadge(question.type)}`}>
                      {REVIEW_QUESTION_TYPE_LABELS[question.type] ?? question.type}
                    </span>
                  </div>
                  {question.description && <div className="mt-0.5 truncate text-xs text-muted-foreground">{question.description}</div>}
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="sm" onClick={() => onEdit(question)}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => onDelete(question)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
}
