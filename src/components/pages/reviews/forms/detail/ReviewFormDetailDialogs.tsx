import { ConfirmDelete } from "@/components/site";
import { ReviewQuestionDialog } from "@/components/pages/reviews/forms/detail/ReviewQuestionDialog";
import type {
  AdminReviewFormQuestion,
  QuestionFormValues,
  ReviewQuestionOption,
} from "@/data/reviewsForms";

export function ReviewFormDetailDialogs({
  questionOpen,
  isEditingQuestion,
  isQuestionPending,
  questionForm,
  questionErrors,
  questionToDelete,
  formToDelete,
  formTitle,
  onQuestionOpenChange,
  onQuestionChange,
  onUpdateOption,
  onAddOption,
  onRemoveOption,
  onSubmitQuestion,
  onQuestionDeleteOpenChange,
  onConfirmQuestionDelete,
  onFormDeleteOpenChange,
  onConfirmFormDelete,
}: {
  questionOpen: boolean;
  isEditingQuestion: boolean;
  isQuestionPending: boolean;
  questionForm: QuestionFormValues;
  questionErrors: Record<string, string>;
  questionToDelete: AdminReviewFormQuestion | null;
  formToDelete: boolean;
  formTitle: string;
  onQuestionOpenChange: (open: boolean) => void;
  onQuestionChange: (form: QuestionFormValues) => void;
  onUpdateOption: (index: number, patch: Partial<ReviewQuestionOption>) => void;
  onAddOption: () => void;
  onRemoveOption: (index: number) => void;
  onSubmitQuestion: () => void;
  onQuestionDeleteOpenChange: (open: boolean) => void;
  onConfirmQuestionDelete: () => void;
  onFormDeleteOpenChange: (open: boolean) => void;
  onConfirmFormDelete: () => void;
}) {
  return (
    <>
      <ReviewQuestionDialog
        open={questionOpen}
        isEditing={isEditingQuestion}
        isPending={isQuestionPending}
        form={questionForm}
        errors={questionErrors}
        onOpenChange={onQuestionOpenChange}
        onChange={onQuestionChange}
        onUpdateOption={onUpdateOption}
        onAddOption={onAddOption}
        onRemoveOption={onRemoveOption}
        onSubmit={onSubmitQuestion}
      />
      <ConfirmDelete
        open={!!questionToDelete}
        onOpenChange={onQuestionDeleteOpenChange}
        onConfirm={onConfirmQuestionDelete}
        title={`Supprimer la question "${questionToDelete?.title}" ?`}
      />
      <ConfirmDelete
        open={formToDelete}
        onOpenChange={onFormDeleteOpenChange}
        onConfirm={onConfirmFormDelete}
        title={`Supprimer "${formTitle}" ?`}
      />
    </>
  );
}
