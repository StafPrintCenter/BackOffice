import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import {
  buildReviewQuestionPayload,
  emptyQuestionForm,
  updateQuestionOption,
} from "@/components/pages/reviews/forms/detail/questionForm";
import type {
  AdminReviewFormPayload,
  AdminReviewFormQuestion,
  QuestionFormValues,
  ReviewQuestionType,
} from "@/data/reviewsForms";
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

export function useReviewFormDetailController(id: string) {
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

  const sortedQuestions = [...(reviewForm?.questions ?? [])].sort((a, b) => a.order - b.order);
  const allOpen = openQuestions && openAnalytics && openResponses;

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

  const toggleAll = () => {
    const next = !allOpen;
    setOpenQuestions(next);
    setOpenAnalytics(next);
    setOpenResponses(next);
  };

  const handleSave = () => {
    if (!reviewForm || !form) return;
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
        onError: (error) =>
          toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
      },
    );
  };

  const handleCancel = () => {
    if (!reviewForm) return;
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
    if (!reviewForm) return;
    publishMutation.mutate(reviewForm.id, {
      onSuccess: () =>
        toast.success(
          reviewForm.status === "disabled" ? "Formulaire réactivé" : "Formulaire publié",
        ),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la publication")),
    });
  };

  const handleDisable = () => {
    if (!reviewForm) return;
    disableMutation.mutate(reviewForm.id, {
      onSuccess: () => toast.success("Formulaire désactivé"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la désactivation")),
    });
  };

  const handleDuplicate = () => {
    if (!reviewForm) return;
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
      options: (question.options ?? []).map((option) => ({
        label: option.label ?? "",
        value: option.value ?? "",
      })),
    });
    setQuestionErrors({});
    setQuestionDialogOpen(true);
  };

  const addOptionRow = () =>
    setQuestionForm((current) => ({
      ...current,
      options: [...current.options, { label: "", value: "" }],
    }));

  const removeOptionRow = (index: number) =>
    setQuestionForm((current) => ({
      ...current,
      options: current.options.filter((_, optionIndex) => optionIndex !== index),
    }));

  const updateOptionRow = (index: number, patch: Partial<QuestionFormValues["options"][number]>) =>
    setQuestionForm((current) => ({
      ...current,
      options: updateQuestionOption(current.options, index, patch),
    }));

  const submitQuestion = () => {
    if (!reviewForm) return;
    const result = buildReviewQuestionPayload(
      questionForm,
      editingQuestion ? editingQuestion.order : sortedQuestions.length,
    );
    if (!result.payload) {
      setQuestionErrors(result.errors);
      return;
    }

    const onSuccess = () => {
      toast.success(editingQuestion ? "Question modifiée" : "Question ajoutée");
      setQuestionDialogOpen(false);
    };
    const onError = (error: unknown) =>
      toast.error(
        getApiErrorMessage(
          error,
          editingQuestion
            ? "Erreur lors de la modification de la question"
            : "Erreur lors de l'ajout de la question",
        ),
      );

    if (editingQuestion) {
      updateQuestionMutation.mutate(
        { questionId: editingQuestion.id, payload: result.payload },
        { onSuccess, onError },
      );
    } else {
      createQuestionMutation.mutate(
        { formId: reviewForm.id, payload: result.payload },
        { onSuccess, onError },
      );
    }
  };

  const moveQuestion = (index: number, direction: -1 | 1) => {
    if (!reviewForm) return;
    const target = index + direction;
    if (target < 0 || target >= sortedQuestions.length) return;
    const reordered = [...sortedQuestions];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    reorderQuestionsMutation.mutate(
      {
        formId: reviewForm.id,
        orderedItems: reordered.map((question, order) => ({ id: question.id, order })),
      },
      {
        onError: (error) =>
          toast.error(getApiErrorMessage(error, "Erreur lors de la réorganisation")),
      },
    );
  };

  const confirmDeleteQuestion = () => {
    if (!questionToDelete) return;
    deleteQuestionMutation.mutate(questionToDelete.id, {
      onSuccess: () => {
        toast.success("Question supprimée");
        setQuestionToDelete(null);
      },
      onError: (error) =>
        toast.error(getApiErrorMessage(error, "Erreur lors de la suppression de la question")),
    });
  };

  const confirmDeleteForm = () => {
    if (!reviewForm) return;
    removeMutation.mutate(reviewForm.id, {
      onSuccess: () => {
        toast.success("Formulaire supprimé");
        navigate({ to: "/reviews/forms" });
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
    });
  };

  const category = categories.find(
    (item) => item.id === reviewForm?.categoryId || item.name === reviewForm?.category,
  );
  const getQuestionTitle = (questionId: string) =>
    reviewForm?.questions.find((question) => question.id === questionId)?.title ?? questionId;

  return {
    reviewForm,
    isLoading,
    categories,
    analytics,
    form,
    setForm,
    isEditing,
    setIsEditing,
    toDelete,
    setToDelete,
    questionDialogOpen,
    setQuestionDialogOpen,
    editingQuestion,
    questionForm,
    setQuestionForm,
    questionErrors,
    questionToDelete,
    setQuestionToDelete,
    openQuestions,
    setOpenQuestions,
    openAnalytics,
    setOpenAnalytics,
    openResponses,
    setOpenResponses,
    allOpen,
    toggleAll,
    isDraft: reviewForm?.status === "draft",
    isPublished: reviewForm?.status === "published",
    isDisabled: reviewForm?.status === "disabled",
    categoryClassName: category?.colorClass,
    sortedQuestions,
    getQuestionTitle,
    isUpdatePending: updateMutation.isPending,
    isPublishPending: publishMutation.isPending,
    isDisablePending: disableMutation.isPending,
    isDuplicatePending: duplicateMutation.isPending,
    isReordering: reorderQuestionsMutation.isPending,
    isQuestionPending: createQuestionMutation.isPending || updateQuestionMutation.isPending,
    handleSave,
    handleCancel,
    handlePublish,
    handleDisable,
    handleDuplicate,
    openCreateQuestion,
    openEditQuestion,
    addOptionRow,
    removeOptionRow,
    updateOptionRow,
    submitQuestion,
    moveQuestion,
    confirmDeleteQuestion,
    confirmDeleteForm,
  };
}
