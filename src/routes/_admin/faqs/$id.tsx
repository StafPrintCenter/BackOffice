import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { AdminDetailActions } from "@/components/site/AdminDetailActions";
import { Button } from "@/components/ui/button";
import { useAdminFaqDetail, useUpdateAdminFaq, useDeleteAdminFaq } from "@/stores/useFaqsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import type { AdminFaqPayload } from "@/data/faqs";
import { SITE } from "@/data/site";
import { FaqContentCards } from "@/components/pages/faqs/detail";

export const Route = createFileRoute("/_admin/faqs/$id")({
  head: () => ({
    meta: [
      { title: `FAQ | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: FaqDetail,
});

function FaqDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const { item: faq, isLoading } = useAdminFaqDetail(id);
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });
  const updateMutation = useUpdateAdminFaq();
  const removeMutation = useDeleteAdminFaq();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminFaqPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (faq && !form) {
      setForm({
        category_id: faq.categoryId,
        question: faq.question,
        answer: faq.answer,
        order: faq.order,
      });
    }
  }, [faq, form]);

  if (isLoading) {
    return (
      <>
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement...
        </div>
      </>
    );
  }

  if (!faq || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/faqs" })}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Retour
          </Button>
        </div>
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          FAQ introuvable.
        </div>
      </>
    );
  }

  const handleSave = () => {
    updateMutation.mutate({ id: faq.id, payload: form }, {
      onSuccess: () => { toast.success("FAQ modifiée"); setIsEditing(false); },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
    });
  };

  const handleCancel = () => {
    setForm({
      category_id: faq.categoryId,
      question: faq.question,
      answer: faq.answer,
      order: faq.order,
    });
    setIsEditing(false);
  };

  return (
    <>
      {/* Barre d'action supérieure */}
      <AdminDetailActions
        isEditing={isEditing}
        isPending={updateMutation.isPending}
        backLabel="Retour"
        onBack={() => navigate({ to: "/faqs" })}
        onCancel={handleCancel}
        onSave={handleSave}
        onStartEdit={() => setIsEditing(true)}
        onDelete={() => setToDelete(true)}
      />

      <FaqContentCards
        faq={faq}
        categories={categories}
        isEditing={isEditing}
        form={form}
        onChangeForm={setForm}
      />

      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          removeMutation.mutate(faq.id, {
            onSuccess: () => {
              toast.success("FAQ supprimée");
              navigate({ to: "/faqs" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title="Supprimer cette FAQ ?"
      />
    </>
  );
}