import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ReviewFormAnalyticsCard,
  ReviewFormDetailDialogs,
  ReviewFormHeaderActions,
  ReviewFormOverviewCard,
  ReviewFormQuestionsCard,
  ReviewFormResponsesCard,
  useReviewFormDetailController,
} from "@/components/pages/reviews/forms/detail";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/reviews/forms/$id")({
  head: () => ({
    meta: [{ title: `Formulaire d'avis | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: ReviewFormDetail,
});

function ReviewFormDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const controller = useReviewFormDetailController(id);
  const { reviewForm, form } = controller;

  if (controller.isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
      </div>
    );
  }

  if (!reviewForm || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/reviews/forms" })}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Retour
          </Button>
        </div>
        <p className="text-muted-foreground">Formulaire introuvable.</p>
      </>
    );
  }

  return (
    <>
      <ReviewFormHeaderActions
        isEditing={controller.isEditing}
        isDraft={controller.isDraft}
        isPublished={controller.isPublished}
        isDisabled={controller.isDisabled}
        allOpen={controller.allOpen}
        isUpdatePending={controller.isUpdatePending}
        isPublishPending={controller.isPublishPending}
        isDisablePending={controller.isDisablePending}
        isDuplicatePending={controller.isDuplicatePending}
        onBack={() => navigate({ to: "/reviews/forms" })}
        onToggleAll={controller.toggleAll}
        onEdit={() => controller.setIsEditing(true)}
        onCancel={controller.handleCancel}
        onSave={controller.handleSave}
        onPublish={controller.handlePublish}
        onDisable={controller.handleDisable}
        onDuplicate={controller.handleDuplicate}
        onDelete={() => controller.setToDelete(true)}
      />
      <div className="max-w-4xl space-y-6">
        <ReviewFormOverviewCard
          reviewForm={reviewForm}
          categories={controller.categories}
          categoryClassName={controller.categoryClassName}
          isEditing={controller.isEditing}
          form={form}
          onChange={controller.setForm}
        />
        {!controller.isEditing && (
          <>
            <ReviewFormQuestionsCard
              questions={controller.sortedQuestions}
              isOpen={controller.openQuestions}
              isReordering={controller.isReordering}
              onToggle={() => controller.setOpenQuestions((value) => !value)}
              onCreate={controller.openCreateQuestion}
              onEdit={controller.openEditQuestion}
              onDelete={controller.setQuestionToDelete}
              onMove={controller.moveQuestion}
            />
            <ReviewFormAnalyticsCard
              analytics={controller.analytics}
              isOpen={controller.openAnalytics}
              onToggle={() => controller.setOpenAnalytics((value) => !value)}
            />
            <ReviewFormResponsesCard
              analytics={controller.analytics}
              isOpen={controller.openResponses}
              getQuestionTitle={controller.getQuestionTitle}
              onToggle={() => controller.setOpenResponses((value) => !value)}
            />
          </>
        )}
      </div>
      <ReviewFormDetailDialogs
        questionOpen={controller.questionDialogOpen}
        isEditingQuestion={!!controller.editingQuestion}
        isQuestionPending={controller.isQuestionPending}
        questionForm={controller.questionForm}
        questionErrors={controller.questionErrors}
        questionToDelete={controller.questionToDelete}
        formToDelete={controller.toDelete}
        formTitle={reviewForm.title}
        onQuestionOpenChange={controller.setQuestionDialogOpen}
        onQuestionChange={controller.setQuestionForm}
        onUpdateOption={controller.updateOptionRow}
        onAddOption={controller.addOptionRow}
        onRemoveOption={controller.removeOptionRow}
        onSubmitQuestion={controller.submitQuestion}
        onQuestionDeleteOpenChange={(open) => !open && controller.setQuestionToDelete(null)}
        onConfirmQuestionDelete={controller.confirmDeleteQuestion}
        onFormDeleteOpenChange={controller.setToDelete}
        onConfirmFormDelete={controller.confirmDeleteForm}
      />
    </>
  );
}
