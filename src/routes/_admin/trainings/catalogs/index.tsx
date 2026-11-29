import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDelete } from "@/components/site";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  fetchAdminTrainingById,
  useAdminTrainingsList,
  useCreateAdminTraining,
  useDeleteAdminTraining,
  useUpdateAdminTraining,
} from "@/stores/useTrainingsStore";
import { getApiErrorMessage } from "@/lib/api/error";
import { sanitizeTrainingPayload, type APIAdminTrainingListItem, type AdminTrainingPayload } from "@/data/trainings";
import { SITE } from "@/data/site";
import {
  TrainingCatalogHeader,
  TrainingCatalogTable,
  TrainingCreateModal,
  emptyTrainingForm,
  trainingFormSchema,
} from "@/components/pages/trainings/catalogs";
import { toPayload } from "@/components/pages/trainings/detail";

export const Route = createFileRoute("/_admin/trainings/catalogs/")({
  head: () => ({
    meta: [
      { title: `Formations | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminTrainings,
});

function AdminTrainings() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminTrainingsList({ perPage: 100 });
  const { items: themes } = useAdminCategoriesList({ perPage: 100, context: "formation" });
  const createMutation = useCreateAdminTraining();
  const updateMutation = useUpdateAdminTraining();
  const removeMutation = useDeleteAdminTraining();

  const [dialog, setDialog] = useState<{ open: boolean; row?: APIAdminTrainingListItem }>({ open: false });
  const [form, setForm] = useState<AdminTrainingPayload>(emptyTrainingForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminTrainingListItem | null>(null);

  const openCreate = () => {
    setForm(emptyTrainingForm);
    setErrors({});
    setDialog({ open: true });
  };

  const openEdit = async (row: APIAdminTrainingListItem) => {
    try {
      const training = await fetchAdminTrainingById(row.id);
      if (!training) {
        toast.error("Formation introuvable.");
        return;
      }
      setForm(toPayload(training));
      setErrors({});
      setDialog({ open: true, row });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Impossible de charger la formation."));
    }
  };

  const closeDialog = (open: boolean) => {
    if (!open) setDialog({ open: false });
    else setDialog((current) => ({ ...current, open }));
  };

  const submit = () => {
    const cleaned: AdminTrainingPayload = {
      ...form,
      objectives: form.objectives.filter((objective) => objective.trim()),
      prerequisites: form.prerequisites.filter((prerequisite) => prerequisite.trim()),
      program: form.program
        .filter((module) => module.title.trim())
        .map((module) => ({ ...module, items: module.items.filter((item) => item.trim()) })),
    };
    const parsed = trainingFormSchema.safeParse(cleaned);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    const payload = sanitizeTrainingPayload(parsed.data);
    if (dialog.row) {
      updateMutation.mutate(
        { id: dialog.row.id, payload },
        {
          onSuccess: () => {
            toast.success("Formation modifiée");
            closeDialog(false);
          },
          onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
      return;
    }

    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Formation créée");
        closeDialog(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <TrainingCatalogHeader
        onReviews={() => navigate({ to: "/trainings/reviews" })}
        onRegistrations={() => navigate({ to: "/trainings/registrations" })}
        onSessions={() => navigate({ to: "/trainings/sessions" })}
        onPayments={() => navigate({ to: "/trainings/payments" })}
      />
      <TrainingCatalogTable
        items={items}
        themes={themes}
        isLoading={isLoading}
        onCreate={openCreate}
        onView={(row) => navigate({ to: "/trainings/catalogs/$id", params: { id: row.id } })}
        onEdit={openEdit}
        onDelete={setToDelete}
      />
      <TrainingCreateModal
        open={dialog.open}
        isEditing={Boolean(dialog.row)}
        form={form}
        themes={themes}
        errors={errors}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={closeDialog}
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
              toast.success("Formation supprimée");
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
