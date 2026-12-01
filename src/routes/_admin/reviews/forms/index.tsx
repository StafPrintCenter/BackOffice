import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { Send, MessageSquareText } from "lucide-react";
import { ConfirmDelete, PageHeader } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  CreateReviewFormDialog,
  emptyReviewForm,
  ReviewFormTable,
  reviewFormSchema,
  type ReviewFormValues,
} from "@/components/pages/reviews/forms/home";
import { type APIAdminReviewFormListItem, type AdminReviewFormPayload } from "@/data/reviewsForms";
import { SITE } from "@/data/site";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  useAdminReviewFormsList,
  useCreateAdminReviewForm,
  useDeleteAdminReviewForm,
} from "@/stores/useReviewFormsStore";

export const Route = createFileRoute("/_admin/reviews/forms/")({
  head: () => ({
    meta: [
      { title: `Formulaires d'avis | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminReviewForms,
});

function AdminReviewForms() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminReviewFormsList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });
  const createMutation = useCreateAdminReviewForm();
  const removeMutation = useDeleteAdminReviewForm();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<ReviewFormValues>(emptyReviewForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminReviewFormListItem | null>(null);

  const openCreate = () => {
    setForm(emptyReviewForm);
    setErrors({});
    setDialogOpen(true);
  };

  const submit = () => {
    const parsed = reviewFormSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => { nextErrors[String(issue.path[0])] = issue.message; });
      setErrors(nextErrors);
      return;
    }

    const payload: AdminReviewFormPayload = {
      title: parsed.data.title,
      description: parsed.data.description,
      category_id: parsed.data.category_id || undefined,
      expires_at: parsed.data.expires_at ? new Date(parsed.data.expires_at).toISOString() : undefined,
      max_responses: parsed.data.max_responses,
      allow_response_edit: parsed.data.allow_response_edit,
    };
    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Formulaire créé en brouillon");
        setDialogOpen(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader
        title="Formulaires d'avis"
        description="Créez et gérez vos formulaires de collecte d'avis."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/reviews/invites" })}>
              <Send className="h-4 w-4" /> Inviter un client
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/reviews/responses" })}>
              <MessageSquareText className="h-4 w-4" /> Voir les réponses
            </Button>
          </div>
        }
      />
      <ReviewFormTable
        items={items}
        isLoading={isLoading}
        categories={categories}
        onCreate={openCreate}
        onView={(reviewForm) => navigate({ to: "/reviews/forms/$id", params: { id: reviewForm.id } })}
        onDelete={setToDelete}
      />
      <CreateReviewFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        form={form}
        errors={errors}
        categories={categories}
        isPending={createMutation.isPending}
        onChange={setForm}
        onSubmit={submit}
      />
      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(open) => !open && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => {
              toast.success("Formulaire supprimé");
              setToDelete(null);
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.title}" ?`}
      />
    </>
  );
}
