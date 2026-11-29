import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { AdminDetailActions } from "@/components/site/AdminDetailActions";
import { Button } from "@/components/ui/button";
import { useAdminTestimonialDetail, useUpdateAdminTestimonial, useDeleteAdminTestimonial } from "@/stores/useTestimonialsStore";
import type { AdminTestimonialPayload } from "@/data/testimonials";
import { SITE } from "@/data/site";
import { TestimonialContentCards } from "@/components/pages/testimonials/detail";

export const Route = createFileRoute("/_admin/testimonials/$id")({
  head: () => ({
    meta: [
      { title: `Témoignage | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: TestimonialDetail,
});

function TestimonialDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const { item: testimonial, isLoading } = useAdminTestimonialDetail(id);
  const updateMutation = useUpdateAdminTestimonial();
  const removeMutation = useDeleteAdminTestimonial();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminTestimonialPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (testimonial && !form) {
      setForm({
        name: testimonial.name,
        role: testimonial.role,
        quote: testimonial.quote,
        rating: testimonial.rating,
        featured: testimonial.featured,
      });
    }
  }, [testimonial, form]);

  if (isLoading) {
    return (
      <>
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement...
        </div>
      </>
    );
  }

  if (!testimonial || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/testimonials" })}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Retour
          </Button>
        </div>
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          Témoignage introuvable.
        </div>
      </>
    );
  }

  const handleSave = () => {
    updateMutation.mutate({ id: testimonial.id, payload: form }, {
      onSuccess: () => { toast.success("Témoignage modifié"); setIsEditing(false); },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
    });
  };

  const handleCancel = () => {
    setForm({
      name: testimonial.name,
      role: testimonial.role,
      quote: testimonial.quote,
      rating: testimonial.rating,
      featured: testimonial.featured,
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
        onBack={() => navigate({ to: "/testimonials" })}
        onCancel={handleCancel}
        onSave={handleSave}
        onStartEdit={() => setIsEditing(true)}
        onDelete={() => setToDelete(true)}
      />

      <TestimonialContentCards
        testimonial={testimonial}
        isEditing={isEditing}
        form={form}
        onChangeForm={setForm}
      />

      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          removeMutation.mutate(testimonial.id, {
            onSuccess: () => {
              toast.success("Témoignage supprimé");
              navigate({ to: "/testimonials" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${testimonial.name}" ?`}
      />
    </>
  );
}