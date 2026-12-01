import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ConfirmDelete, PageHeader } from "@/components/site";
import {
  ShortLinkFormDialog,
  ShortLinkTable,
  emptyShortLinkForm,
  shortLinkSchema,
  type ShortLinkFormValues,
} from "@/components/pages/shortlinks/home";
import { type APIAdminShortLinkListItem, type AdminShortLinkPayload } from "@/data/shortlinks";
import { SITE } from "@/data/site";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  useAdminShortLinksList,
  useCreateAdminShortLink,
  useDeleteAdminShortLink,
  useUpdateAdminShortLink,
} from "@/stores/useShortLinksStore";

export const Route = createFileRoute("/_admin/shortlinks/")({
  head: () => ({
    meta: [{ title: `Liens courts | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminShortLinks,
});

function AdminShortLinks() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminShortLinksList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });
  const createMutation = useCreateAdminShortLink();
  const updateMutation = useUpdateAdminShortLink();
  const removeMutation = useDeleteAdminShortLink();
  const [dialog, setDialog] = useState<{ open: boolean; row?: APIAdminShortLinkListItem }>({
    open: false,
  });
  const [form, setForm] = useState<ShortLinkFormValues>(emptyShortLinkForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminShortLinkListItem | null>(null);

  const openCreate = () => {
    setForm(emptyShortLinkForm);
    setErrors({});
    setDialog({ open: true });
  };

  const openEdit = (row: APIAdminShortLinkListItem) => {
    setForm({
      long_url: row.longUrl,
      alias: row.alias,
      category: row.category,
      is_active: row.isActive,
      activate_at: row.activateAt ? row.activateAt.slice(0, 10) : "",
      expires_at: row.expiresAt ? row.expiresAt.slice(0, 10) : "",
    });
    setErrors({});
    setDialog({ open: true, row });
  };

  const submit = () => {
    const parsed = shortLinkSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    const payload = parsed.data as AdminShortLinkPayload;
    if (dialog.row) {
      updateMutation.mutate(
        { id: dialog.row.id, payload },
        {
          onSuccess: () => {
            toast.success("Lien modifié");
            setDialog({ open: false });
          },
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          toast.success("Lien créé");
          setDialog({ open: false });
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
      });
    }
  };

  return (
    <>
      <PageHeader
        title="Liens courts"
        description="Redirections trackées avec statistiques de clics."
      />
      <ShortLinkTable
        items={items}
        isLoading={isLoading}
        categories={categories}
        onCreate={openCreate}
        onEdit={openEdit}
        onDelete={setToDelete}
        onView={(row) => navigate({ to: "/shortlinks/$id", params: { id: row.id } })}
      />
      <ShortLinkFormDialog
        open={dialog.open}
        isEditing={!!dialog.row}
        form={form}
        errors={errors}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={(open) => setDialog({ open, row: dialog.row })}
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
              toast.success("Lien supprimé");
              setToDelete(null);
            },
            onError: (error) =>
              toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.alias}" ?`}
      />
    </>
  );
}
