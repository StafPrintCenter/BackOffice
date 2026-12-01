import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  ReviewFormAnalyticsCard,
  ReviewFormHeaderActions,
  ReviewFormOverviewCard,
  ReviewFormQuestionsCard,
  ReviewFormResponsesCard,
  ReviewQuestionDialog,
} from "@/components/pages/reviews/forms/detail";
import {
  CHOICE_QUESTION_TYPES,
  type AdminReviewFormPayload,
  type AdminReviewFormQuestion,
  type AdminReviewQuestionPayload,
  type QuestionFormValues,
  type ReviewQuestionOption,
  type ReviewQuestionType,
} from "@/data/reviewsForms";
import { SITE } from "@/data/site";
import {
  useAdminReviewFormAnalytics,
  useAdminReviewFormDetail,
  useDeleteAdminReviewForm,
  useDisableAdminReviewForm,
  useDuplicateAdminReviewForm,
  usePublishAdminReviewForm,
  useUpdateAdminReviewForm,
} from "@/stores/useReviewFormsStore";
import {
  useCreateAdminReviewQuestion,
  useDeleteAdminReviewQuestion,
  useReorderAdminReviewQuestions,
  useUpdateAdminReviewQuestion,
} from "@/stores/useReviewQuestionsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";

export const Route = createFileRoute("/_admin/reviews/forms/$id")({
  head: () => ({
    meta: [
      { title: `Formulaire d'avis | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReviewFormDetail,
});

const emptyQuestionForm: QuestionFormValues = {
  type: "short_text",
  title: "",
  description: "",
  is_required: false,
  maxLength: "",
  min: "",
  max: "",
  maxSizeKb: "",
  options: [],
};

function slugifyOptionValue(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function ReviewFormDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: reviewForm, isLoading } = useAdminReviewFormDetail(id);
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });
  const { analytics } = useAdminReviewFormAnalytics(id);
  const updateMutation = useUpdateAdminReviewForm();
  const removeMutation = useDeleteAdminReviewForm();
  const publishMutation = usePublishAdminReviewForm();
  const disableMutation = useDisableAdminReviewForm();
  const duplicateMutation = useDuplicateAdminReviewForm();
  const createQuestionMutation = useCreateAdminReviewQuestion();
  const updateQuestionMutation = useUpdateAdminReviewQuestion();
  const deleteQuestionMutation = useDeleteAdminReviewQuestion();
  const reorderQuestionsMutation = useReorderAdminReviewQuestions();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminReviewFormPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);
  const [questionDialogOpen, setQuestionDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<AdminReviewFormQuestion | null>(null);
  const [questionForm, setQuestionForm] = useState<QuestionFormValues>(emptyQuestionForm);
  const [questionErrors, setQuestionErrors] = useState<Record<string, string>>({});
  const [questionToDelete, setQuestionToDelete] = useState<AdminReviewFormQuestion | null>(null);
  const [openQuestions, setOpenQuestions] = useState(true);
  const [openAnalytics, setOpenAnalytics] = useState(true);
  const [openResponses, setOpenResponses] = useState(true);

  const allOpen = openQuestions && openAnalytics && openResponses;
  const toggleAll = () => {
    const next = !allOpen;
    setOpenQuestions(next);
    setOpenAnalytics(next);
    setOpenResponses(next);
  };

  useEffect(() => {
    if (reviewForm && !form) {
      setForm({
        title: reviewForm.title,
        description: reviewForm.description,
        category_id: reviewForm.categoryId ?? "",
        expires_at: reviewForm.expiresAt ?? "",
        max_responses: reviewForm.maxResponses ?? undefined,
        allow_response_edit: reviewForm.allowResponseEdit,
      });
    }
  }, [reviewForm, form]);

  if (isLoading) {
    return <div className="flex items-center justify-center py-24 text-muted-foreground"><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...</div>;
  }

  if (!reviewForm || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/reviews/forms" })}><ArrowLeft className="mr-1 h-4 w-4" /> Retour</Button>
        </div>
        <p className="text-muted-foreground">Formulaire introuvable.</p>
      </>
    );
  }

  const isDraft = reviewForm.status === "draft";
  const isPublished = reviewForm.status === "published";
  const isDisabled = reviewForm.status === "disabled";
  const category = categories.find((item) => item.id === reviewForm.categoryId || item.name === reviewForm.category);
  const sortedQuestions = [...reviewForm.questions].sort((a, b) => a.order - b.order);
  const getQuestionTitle = (questionId: string) => reviewForm.questions.find((question) => question.id === questionId)?.title ?? questionId;

  const handleSave = () => {
    updateMutation.mutate(
      {
        id: reviewForm.id,
        payload: {
          ...form,
          category_id: form.category_id || undefined,
          expires_at: form.expires_at ? new Date(form.expires_at).toISOString() : undefined,
        },
      },
      {
        onSuccess: () => {
          toast.success("Formulaire modifié");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
      },
    );
  };

  const handleCancel = () => {
    setForm({
      title: reviewForm.title,
      description: reviewForm.description,
      category_id: reviewForm.categoryId ?? "",
      expires_at: reviewForm.expiresAt ?? "",
      max_responses: reviewForm.maxResponses ?? undefined,
      allow_response_edit: reviewForm.allowResponseEdit,
    });
    setIsEditing(false);
  };

  const handlePublish = () => {
    publishMutation.mutate(reviewForm.id, {
      onSuccess: () => toast.success(isDisabled ? "Formulaire réactivé" : "Formulaire publié"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la publication")),
    });
  };

  const handleDisable = () => {
    disableMutation.mutate(reviewForm.id, {
      onSuccess: () => toast.success("Formulaire désactivé"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la désactivation")),
    });
  };

  const handleDuplicate = () => {
    duplicateMutation.mutate(reviewForm.id, {
      onSuccess: (duplicate) => {
        toast.success("Formulaire dupliqué");
        navigate({ to: "/reviews/forms/$id", params: { id: duplicate.id } });
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la duplication")),
    });
  };

  const openCreateQuestion = () => {
    setEditingQuestion(null);
    setQuestionForm(emptyQuestionForm);
    setQuestionErrors({});
    setQuestionDialogOpen(true);
  };

  const openEditQuestion = (question: AdminReviewFormQuestion) => {
    const rules = question.validationRules ?? {};
    const settings = question.settings ?? {};
    setEditingQuestion(question);
    setQuestionForm({
      type: question.type as ReviewQuestionType,
      title: question.title,
      description: question.description ?? "",
      is_required: question.isRequired,
      maxLength: rules.max_length != null ? String(rules.max_length) : "",
      min: rules.min != null ? String(rules.min) : "",
      max: rules.max != null ? String(rules.max) : "",
      maxSizeKb: settings.max_size_kb != null ? String(settings.max_size_kb) : "",
      options: (question.options ?? []).map((option) => ({ label: option.label ?? "", value: option.value ?? "" })),
    });
    setQuestionErrors({});
    setQuestionDialogOpen(true);
  };

  const addOptionRow = () => setQuestionForm((current) => ({ ...current, options: [...current.options, { label: "", value: "" }] }));
  const removeOptionRow = (index: number) => setQuestionForm((current) => ({ ...current, options: current.options.filter((_, optionIndex) => optionIndex !== index) }));
  const updateOptionRow = (index: number, patch: Partial<ReviewQuestionOption>) => {
    setQuestionForm((current) => {
      const options = [...current.options];
      const original = options[index];
      const next = { ...original, ...patch };
      if (patch.label !== undefined && (original.value === "" || original.value === slugifyOptionValue(original.label))) {
        next.value = slugifyOptionValue(next.label);
      }
      options[index] = next;
      return { ...current, options };
    });
  };

  const submitQuestion = () => {
    const errors: Record<string, string> = {};
    if (questionForm.title.trim().length < 2) errors.title = "Le titre est requis.";
    const isChoiceType = CHOICE_QUESTION_TYPES.includes(questionForm.type);
    const cleanOptions = questionForm.options
      .map((option) => ({ label: option.label.trim(), value: option.value.trim() || slugifyOptionValue(option.label) }))
      .filter((option) => option.label.length > 0);
    if (isChoiceType && cleanOptions.length < 2) errors.options = "Ajoutez au moins deux options.";
    if (questionForm.type === "number" && questionForm.min !== "" && questionForm.max !== "" && Number(questionForm.min) > Number(questionForm.max)) {
      errors.max = "Le maximum doit être supérieur au minimum.";
    }
    if (Object.keys(errors).length > 0) {
      setQuestionErrors(errors);
      return;
    }

    let validationRules: string | undefined;
    if (questionForm.type === "short_text" || questionForm.type === "long_text") {
      if (questionForm.maxLength !== "") validationRules = JSON.stringify({ max_length: Number(questionForm.maxLength) });
    } else if (questionForm.type === "number") {
      const rules: Record<string, number> = {};
      if (questionForm.min !== "") rules.min = Number(questionForm.min);
      if (questionForm.max !== "") rules.max = Number(questionForm.max);
      if (Object.keys(rules).length > 0) validationRules = JSON.stringify(rules);
    }

    const settings = questionForm.type === "file" && questionForm.maxSizeKb !== ""
      ? JSON.stringify({ max_size_kb: Number(questionForm.maxSizeKb) })
      : undefined;
    const payload: AdminReviewQuestionPayload = {
      type: questionForm.type,
      title: questionForm.title.trim(),
      description: questionForm.description.trim() || undefined,
      order: editingQuestion ? editingQuestion.order : sortedQuestions.length,
      is_required: questionForm.is_required,
      validation_rules: validationRules,
      options: isChoiceType ? JSON.stringify(cleanOptions) : undefined,
      settings,
    };

    const onSuccess = () => {
      toast.success(editingQuestion ? "Question modifiée" : "Question ajoutée");
      setQuestionDialogOpen(false);
    };
    const onError = (error: unknown) => toast.error(getApiErrorMessage(error, editingQuestion ? "Erreur lors de la modification de la question" : "Erreur lors de l'ajout de la question"));

    if (editingQuestion) {
      updateQuestionMutation.mutate({ questionId: editingQuestion.id, payload }, { onSuccess, onError });
    } else {
      createQuestionMutation.mutate({ formId: reviewForm.id, payload }, { onSuccess, onError });
    }
  };

  const moveQuestion = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= sortedQuestions.length) return;
    const reordered = [...sortedQuestions];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    reorderQuestionsMutation.mutate(
      { formId: reviewForm.id, orderedItems: reordered.map((question, order) => ({ id: question.id, order })) },
      { onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la réorganisation")) },
    );
  };

  return (
    <>
      <ReviewFormHeaderActions
        isEditing={isEditing}
        isDraft={isDraft}
        isPublished={isPublished}
        isDisabled={isDisabled}
        allOpen={allOpen}
        isUpdatePending={updateMutation.isPending}
        isPublishPending={publishMutation.isPending}
        isDisablePending={disableMutation.isPending}
        isDuplicatePending={duplicateMutation.isPending}
        onBack={() => navigate({ to: "/reviews/forms" })}
        onToggleAll={toggleAll}
        onEdit={() => setIsEditing(true)}
        onCancel={handleCancel}
        onSave={handleSave}
        onPublish={handlePublish}
        onDisable={handleDisable}
        onDuplicate={handleDuplicate}
        onDelete={() => setToDelete(true)}
      />
      <div className="max-w-4xl space-y-6">
        <ReviewFormOverviewCard
          reviewForm={reviewForm}
          categories={categories}
          categoryClassName={category?.colorClass}
          isEditing={isEditing}
          form={form}
          onChange={setForm}
        />
        {!isEditing && (
          <>
            <ReviewFormQuestionsCard
              questions={sortedQuestions}
              isOpen={openQuestions}
              isReordering={reorderQuestionsMutation.isPending}
              onToggle={() => setOpenQuestions((value) => !value)}
              onCreate={openCreateQuestion}
              onEdit={openEditQuestion}
              onDelete={setQuestionToDelete}
              onMove={moveQuestion}
            />
            <ReviewFormAnalyticsCard analytics={analytics} isOpen={openAnalytics} onToggle={() => setOpenAnalytics((value) => !value)} />
            <ReviewFormResponsesCard
              analytics={analytics}
              isOpen={openResponses}
              getQuestionTitle={getQuestionTitle}
              onToggle={() => setOpenResponses((value) => !value)}
            />
          </>
        )}
      </div>
      <ReviewQuestionDialog
        open={questionDialogOpen}
        isEditing={!!editingQuestion}
        isPending={createQuestionMutation.isPending || updateQuestionMutation.isPending}
        form={questionForm}
        errors={questionErrors}
        onOpenChange={setQuestionDialogOpen}
        onChange={setQuestionForm}
        onUpdateOption={updateOptionRow}
        onAddOption={addOptionRow}
        onRemoveOption={removeOptionRow}
        onSubmit={submitQuestion}
      />
      <ConfirmDelete
        open={!!questionToDelete}
        onOpenChange={(open) => !open && setQuestionToDelete(null)}
        onConfirm={() => {
          if (!questionToDelete) return;
          deleteQuestionMutation.mutate(questionToDelete.id, {
            onSuccess: () => {
              toast.success("Question supprimée");
              setQuestionToDelete(null);
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression de la question")),
          });
        }}
        title={`Supprimer la question "${questionToDelete?.title}" ?`}
      />
      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => removeMutation.mutate(reviewForm.id, {
          onSuccess: () => {
            toast.success("Formulaire supprimé");
            navigate({ to: "/reviews/forms" });
          },
          onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
        })}
        title={`Supprimer "${reviewForm.title}" ?`}
      />
    </>
  );
}
