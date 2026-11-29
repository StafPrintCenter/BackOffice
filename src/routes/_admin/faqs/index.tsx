import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import {
  useAdminFaqsList,
  useCreateAdminFaq,
  useDeleteAdminFaq,
  useUpdateAdminFaq,
} from "@/stores/useFaqsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import type { APIAdminFaq } from "@/data/faqs";
import { SITE } from "@/data/site";
import { FaqCreateModal } from "@/components/pages/faqs/home/CreateModal";
import { getFaqTableColumns } from "@/components/pages/faqs/home/TableColumns";

export const Route = createFileRoute("/_admin/faqs/")({
  head: () => ({
    meta: [
      { title: `FAQ | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: AdminFaqs,
});

function AdminFaqs() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminFaqsList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });

  const createMutation = useCreateAdminFaq();
  const updateMutation = useUpdateAdminFaq();
  const removeMutation = useDeleteAdminFaq();

  const [open, setOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<APIAdminFaq | null>(null);
  const [toDelete, setToDelete] = useState<APIAdminFaq | null>(null);

  const sorted = [...items].sort((a, b) => a.order - b.order);

  const openCreate = () => {
    setSelectedFaq(null);
    setOpen(true);
  };

  const submit = (payload: Parameters<typeof createMutation.mutate>[0]) => {
    if (selectedFaq) {
      updateMutation.mutate(
        { id: selectedFaq.id, payload },
        {
          onSuccess: () => {
            toast.success("FAQ modifiée");
            setOpen(false);
            setSelectedFaq(null);
          },
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
      return;
    }

    createMutation.mutate(payload, {
      onSuccess: () => { toast.success("FAQ créée"); setOpen(false); },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader title="FAQ" description="Questions fréquentes affichées sur le site." />
      <DataTable<APIAdminFaq>
        data={sorted}
        isLoading={isLoading}
        searchKeys={["question", "answer", "category"]}
        createLabel="Nouvelle FAQ"
        filterOptions={{
          category: categories.map((category) => ({
            value: category.slug,
            label: category.name,
          })),
        }}
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/faqs/$id", params: { id: r.id } })}
        onEdit={(faq) => {
          setSelectedFaq(faq);
          setOpen(true);
        }}
        onDelete={(r) => setToDelete(r)}
        columns={getFaqTableColumns(categories)}
      />

      <FaqCreateModal
        open={open}
        faq={selectedFaq ?? undefined}
        categories={categories}
        nextOrder={items.length + 1}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={(value) => {
          setOpen(value);
          if (!value) setSelectedFaq(null);
        }}
        onSubmit={submit}
      />

      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => { toast.success("FAQ supprimée"); setToDelete(null); },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title="Supprimer cette FAQ ?"
      />
    </>
  );
}
