import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import {
  useAdminStatsList,
  useCreateAdminStat,
  useDeleteAdminStat,
  useUpdateAdminStat,
} from "@/stores/useStatsStore";
import type { APIAdminStat, AdminStatPayload } from "@/data/stats";
import { SITE } from "@/data/site";
import { StatFormDialog } from "@/components/pages/stats/home/FormDialog";
import {
  emptyStatForm,
  statFormSchema,
  type StatFormValues,
} from "@/components/pages/stats/home/FormSchema";
import { statTableColumns } from "@/components/pages/stats/home/TableColumns";

export const Route = createFileRoute("/_admin/stats/")({
  head: () => ({
    meta: [{ title: `Statistiques | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminStats,
});

function AdminStats() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminStatsList();

  const createMutation = useCreateAdminStat();
  const updateMutation = useUpdateAdminStat();
  const removeMutation = useDeleteAdminStat();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<StatFormValues>(emptyStatForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedStat, setSelectedStat] = useState<APIAdminStat | null>(null);
  const [toDelete, setToDelete] = useState<APIAdminStat | null>(null);

  const openCreate = () => {
    setSelectedStat(null);
    setForm(emptyStatForm);
    setErrors({});
    setOpen(true);
  };

  const openEdit = (stat: APIAdminStat) => {
    setSelectedStat(stat);
    setForm({ key: stat.key, label: stat.label, value: stat.value, suffix: stat.suffix });
    setErrors({});
    setOpen(true);
  };

  const submit = () => {
    const parsed = statFormSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }
    const payload = parsed.data as AdminStatPayload;
    if (selectedStat) {
      updateMutation.mutate(
        { id: selectedStat.id, payload },
        {
          onSuccess: () => {
            toast.success("Statistique modifiée");
            setOpen(false);
            setSelectedStat(null);
          },
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
      return;
    }

    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Statistique créée");
        setOpen(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader
        title="Statistiques vitrine"
        description="Chiffres affichés en front (projets, clients, années...)."
      />

      <DataTable<APIAdminStat>
        data={items}
        isLoading={isLoading}
        searchKeys={["key", "label"]}
        showSearch
        createLabel="Nouvelle statistique"
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/stats/$id", params: { id: r.id } })}
        onEdit={openEdit}
        onDelete={(r) => setToDelete(r)}
        columns={statTableColumns}
      />

      <StatFormDialog
        open={open}
        stat={selectedStat ?? undefined}
        form={form}
        errors={errors}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={(value) => {
          setOpen(value);
          if (!value) setSelectedStat(null);
        }}
        onChange={setForm}
        onSubmit={submit}
      />

      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => {
              toast.success("Statistique supprimée");
              setToDelete(null);
            },
            onError: (error) =>
              toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.label}" ?`}
      />
    </>
  );
}
