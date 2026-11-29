import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import {
  useAdminServicesList,
  useCreateAdminService,
  useUpdateAdminService,
  useDeleteAdminService,
} from "@/stores/useServicesStore";
import type {
  APIAdminServiceListItem,
  AdminServicePayload,
  ServiceCategoryEnum,
} from "@/data/services";
import { SITE } from "@/data/site";
import { ServiceFormDialog } from "@/components/pages/services/home/FormDialog";
import {
  emptyServiceForm,
  serviceFormSchema,
  type ServiceFormValues,
} from "@/components/pages/services/home/FormSchema";
import { serviceTableColumns } from "@/components/pages/services/home/TableColumns";

export const Route = createFileRoute("/_admin/services/")({
  head: () => ({
    meta: [{ title: `Services | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminServices,
});

function AdminServices() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminServicesList({ perPage: 100 });

  const createMutation = useCreateAdminService();
  const updateMutation = useUpdateAdminService();
  const removeMutation = useDeleteAdminService();

  const [dialog, setDialog] = useState<{ open: boolean; row?: APIAdminServiceListItem }>({
    open: false,
  });
  const [form, setForm] = useState<ServiceFormValues>(emptyServiceForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminServiceListItem | null>(null);

  const openCreate = () => {
    setForm(emptyServiceForm);
    setErrors({});
    setDialog({ open: true });
  };

  const openEdit = (row: APIAdminServiceListItem) => {
    setForm({
      title: row.title,
      slug: row.slug ?? "",
      category: row.category,
      icon: row.icon ?? "Sparkles",
      color: row.color ?? "#E07856",
      featured: !!row.featured,
      short: row.short ?? "",
      long: row.long ?? "",
    });
    setErrors({});
    setDialog({ open: true, row });
  };

  const submit = () => {
    const parsed = serviceFormSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }

    const payload: AdminServicePayload = {
      title: parsed.data.title,
      slug: parsed.data.slug || undefined,
      category: parsed.data.category as ServiceCategoryEnum,
      icon: parsed.data.icon,
      color: parsed.data.color,
      featured: parsed.data.featured,
      short: parsed.data.short,
      long: parsed.data.long,
      features: [],
      process: [],
    };

    if (dialog.row) {
      updateMutation.mutate(
        { id: dialog.row.id, payload },
        {
          onSuccess: () => {
            toast.success("Service modifié");
            setDialog({ open: false });
          },
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          toast.success("Service créé");
          setDialog({ open: false });
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
      });
    }
  };

  return (
    <>
      <PageHeader title="Services" description="Gérez les prestations affichées sur le site." />

      <DataTable<APIAdminServiceListItem>
        data={items}
        isLoading={isLoading}
        searchKeys={["title", "category", "short"]}
        createLabel="Nouveau service"
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/services/$id", params: { id: r.id } })}
        onEdit={openEdit}
        onDelete={(r) => setToDelete(r)}
        columns={serviceTableColumns}
      />

      <ServiceFormDialog
        open={dialog.open}
        row={dialog.row}
        form={form}
        errors={errors}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={(open) => setDialog({ open, row: dialog.row })}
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
              toast.success("Service supprimé");
              setToDelete(null);
            },
            onError: (error) =>
              toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.title}" ?`}
      />
    </>
  );
}
