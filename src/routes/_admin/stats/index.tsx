import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import { useAdminStatsList, useCreateAdminStat, useDeleteAdminStat } from "@/stores/useStatsStore";
import type { APIAdminStat, AdminStatPayload } from "@/data/stats";
import { SITE } from "@/data/site";
import { StatFormDialog } from "@/components/pages/stats/home/FormDialog";
import {
  emptyStatForm,
  statFormSchema,
  type StatFormValues,
} from "@/components/pages/stats/home/FormSchema";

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
  const removeMutation = useDeleteAdminStat();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<StatFormValues>(emptyStatForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminStat | null>(null);

  const openCreate = () => {
    setForm(emptyStatForm);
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
    createMutation.mutate(parsed.data as AdminStatPayload, {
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
        onEdit={(r) => navigate({ to: "/stats/$id", params: { id: r.id } })}
        onDelete={(r) => setToDelete(r)}
        columns={[
          {
            key: "key",
            label: "Clé",
            render: (r) => (
              <code className="font-mono text-xs font-medium text-primary">{r.key}</code>
            ),
          },
          {
            key: "label",
            label: "Libellé",
            render: (r) => <div className="font-medium">{r.label}</div>,
          },
          {
            key: "value",
            label: "Valeur",
            render: (r) => (
              <span className="font-display text-lg font-bold text-primary">
                {r.value}
                {r.suffix}
              </span>
            ),
          },
        ]}
      />

      <StatFormDialog
        open={open}
        form={form}
        errors={errors}
        isPending={createMutation.isPending}
        onOpenChange={setOpen}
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
