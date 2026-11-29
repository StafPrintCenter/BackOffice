import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserRoundPlus, ClipboardClock, Wallet, Speech } from "lucide-react";
import { z } from "zod";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import { Button } from "@/components/ui/button";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  useAdminTrainingDetail,
  useAdminTrainingsList,
  useCreateAdminTraining,
  useUpdateAdminTraining,
  useDeleteAdminTraining,
} from "@/stores/useTrainingsStore";
import { getApiErrorMessage } from "@/lib/api/error";
import { sanitizeTrainingPayload } from "@/data/trainings";
import type { APIAdminTrainingListItem, AdminTrainingPayload } from "@/data/trainings";
import { SITE } from "@/data/site";
import { TrainingCreateModal } from "@/components/pages/trainings/catalogs/CreateModal";
import { getTrainingTableColumns } from "@/components/pages/trainings/catalogs/TableColumns";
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

const empty: AdminTrainingPayload = {
  title: "",
  theme_id: "",
  duration: "",
  duration_hours: 0,
  level: "Débutant",
  price: 0,
  short: "",
  audience: "",
  objectives: [""],
  prerequisites: [""],
  program: [{ title: "", items: [""] }],
  certification: "",
  schedule: "",
  max_seats: 0,
  access_min_ratio: 0,
  registration_deadline: "",
  start_date: "",
  end_date: "",
  location: "",
  waiting_list_enabled: false,
  cover_color: "",
  status: "draft",
};

function AdminTrainings() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminTrainingsList({ perPage: 100 });
  const { items: themes } = useAdminCategoriesList({ perPage: 100, context: "formation" });
  const createMutation = useCreateAdminTraining();
  const updateMutation = useUpdateAdminTraining();
  const removeMutation = useDeleteAdminTraining();

  const [dialog, setDialog] = useState<{ open: boolean; row?: APIAdminTrainingListItem }>({ open: false });
  const [editingId, setEditingId] = useState<string>();
  const [form, setForm] = useState<AdminTrainingPayload>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminTrainingListItem | null>(null);
  const { item: editingTraining, isLoading: isLoadingDetail, isError: detailRequestError } = useAdminTrainingDetail(editingId);

  useEffect(() => {
    if (editingTraining && editingTraining.id === editingId) {
      setForm(toPayload(editingTraining));
      setErrors({});
    }
  }, [editingId, editingTraining]);

  const openCreate = () => {
    setEditingId(undefined);
    setForm(empty);
    setErrors({});
    setDialog({ open: true });
  };

  const openEdit = (row: APIAdminTrainingListItem) => {
    setEditingId(row.id);
    setForm(empty);
    setErrors({});
    setDialog({ open: true, row });
  };

  const closeDialog = (open: boolean) => {
    setDialog((current) => ({ open, row: open ? current.row : undefined }));
    if (!open) setEditingId(undefined);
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
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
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
      <PageHeader
        title="Formations"
        description="Programmes proposés au public."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/reviews" })}>
              <ClipboardClock className="h-4 w-4" /> Soumissions en attente
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/registrations" })}>
              <UserRoundPlus className="h-4 w-4" /> Inscriptions
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/sessions" })}>
              <Speech className="h-4 w-4" /> Sessions
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/payments" })}>
              <Wallet className="h-4 w-4" /> Paiements
            </Button>
          </div>
        }
      />

      <DataTable<APIAdminTrainingListItem>
        data={items}
        isLoading={isLoading}
        searchKeys={["title", "theme"]}
        createLabel="Nouvelle formation"
        filterOptions={{ category: themes.map((theme) => ({ value: theme.slug, label: theme.name })) }}
        onCreate={openCreate}
        onView={(row) => navigate({ to: "/trainings/catalogs/$id", params: { id: row.id } })}
        onEdit={openEdit}
        onDelete={setToDelete}
        columns={getTrainingTableColumns(themes)}
      />

      <TrainingCreateModal
        open={dialog.open}
        isEditing={Boolean(dialog.row)}
        form={form}
        themes={themes}
        errors={errors}
        isPending={createMutation.isPending || updateMutation.isPending}
        isLoadingDetail={Boolean(dialog.row) && isLoadingDetail}
        detailError={Boolean(dialog.row) && (detailRequestError || (!isLoadingDetail && !editingTraining))}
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

const trainingFormSchema = z.object({
  title: z.string().trim().min(2).max(120),
  theme_id: z.string().trim().min(1, "Le thème est requis"),
  duration: z.string().trim().min(1).max(50),
  duration_hours: z.number().min(0),
  level: z.enum(["Débutant", "Intermédiaire", "Avancé"]),
  price: z.number().min(0),
  original_price: z.number().min(0).nullable().optional(),
  short: z.string().trim().min(2).max(300),
  audience: z.string().trim().min(1),
  objectives: z.array(z.string().trim().min(1)).min(1),
  prerequisites: z.array(z.string().trim().min(1)),
  program: z.array(z.object({ title: z.string().min(1), items: z.array(z.string().min(1)) })).min(1),
  certification: z.string().trim().min(1),
  schedule: z.string().trim().min(1),
  max_seats: z.number().min(0).nullable().optional(),
  access_min_ratio: z.number().min(0).max(1).nullable().optional(),
  registration_deadline: z.string().trim().optional(),
  start_date: z.string().trim().optional(),
  end_date: z.string().trim().optional(),
  location: z.string().trim().optional(),
  waiting_list_enabled: z.boolean().optional(),
  cover_color: z.string().trim().optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
}).refine(
  (data) => !data.start_date || !data.end_date || data.end_date >= data.start_date,
  { message: "La date de fin doit être après la date de début", path: ["end_date"] },
);
