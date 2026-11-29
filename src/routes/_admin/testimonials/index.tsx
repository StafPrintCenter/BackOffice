import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import {
  useAdminTestimonialsList,
  useCreateAdminTestimonial,
  useDeleteAdminTestimonial,
  useUpdateAdminTestimonial,
} from "@/stores/useTestimonialsStore";
import type { APIAdminTestimonial } from "@/data/testimonials";
import { SITE } from "@/data/site";
import { TestimonialCreateModal } from "@/components/pages/testimonials/home/CreateModal";
import { testimonialTableColumns } from "@/components/pages/testimonials/home/TableColumns";

export const Route = createFileRoute("/_admin/testimonials/")({
  head: () => ({
    meta: [
      { title: `Témoignages | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: AdminTestimonials,
});

function AdminTestimonials() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminTestimonialsList({ perPage: 100 });

  const createMutation = useCreateAdminTestimonial();
  const updateMutation = useUpdateAdminTestimonial();
  const removeMutation = useDeleteAdminTestimonial();

  const [open, setOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<APIAdminTestimonial | null>(null);
  const [toDelete, setToDelete] = useState<APIAdminTestimonial | null>(null);

  const openCreate = () => {
    setSelectedTestimonial(null);
    setOpen(true);
  };

  const submit = (payload: Parameters<typeof createMutation.mutate>[0]) => {
    if (selectedTestimonial) {
      updateMutation.mutate(
        { id: selectedTestimonial.id, payload },
        {
          onSuccess: () => {
            toast.success("Témoignage modifié");
            setOpen(false);
            setSelectedTestimonial(null);
          },
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
      return;
    }

    createMutation.mutate(payload, {
      onSuccess: () => { toast.success("Témoignage créé"); setOpen(false); },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader title="Témoignages" description="Retours clients affichés sur le site." />
      <DataTable<APIAdminTestimonial>
        data={items}
        isLoading={isLoading}
        searchKeys={["name", "role"]}
        createLabel="Nouveau témoignage"
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/testimonials/$id", params: { id: r.id } })}
        onEdit={(testimonial) => {
          setSelectedTestimonial(testimonial);
          setOpen(true);
        }}
        onDelete={(r) => setToDelete(r)}
        columns={testimonialTableColumns}
      />

      <TestimonialCreateModal
        open={open}
        testimonial={selectedTestimonial ?? undefined}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={(value) => {
          setOpen(value);
          if (!value) setSelectedTestimonial(null);
        }}
        onSubmit={submit}
      />

      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => { toast.success("Témoignage supprimé"); setToDelete(null); },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.name}" ?`}
      />
    </>
  );
}
