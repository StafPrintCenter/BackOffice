import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { AdminDetailActions } from "@/components/site/AdminDetailActions";
import { Button } from "@/components/ui/button";
import { useAdminServiceDetail, useUpdateAdminService, useDeleteAdminService } from "@/stores/useServicesStore";
import type { AdminServicePayload } from "@/data/services";
import { SITE } from "@/data/site";
import { ServiceContentCards } from "@/components/pages/services/detail";

export const Route = createFileRoute("/_admin/services/$id")({
  head: () => ({
    meta: [
      { title: `Service | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const { item: service, isLoading } = useAdminServiceDetail(id);
  const updateMutation = useUpdateAdminService();
  const removeMutation = useDeleteAdminService();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminServicePayload | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (service && !form) {
      setForm({
        slug: service.slug ?? "",
        title: service.title,
        icon: service.icon ?? "Sparkles",
        category: service.category,
        featured: !!service.featured,
        short: service.short ?? "",
        long: service.long ?? "",
        color: service.color ?? "#E07856",
        features: service.features ?? [],
        process: service.process ?? [],
      });
    }
  }, [service, form]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement...
      </div>
    );
  }

  if (!service || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/services" })}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Retour
          </Button>
        </div>
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          Service introuvable.
        </div>
      </>
    );
  }

  const handleSave = () => {
    updateMutation.mutate(
      { id: service.id, payload: form },
      {
        onSuccess: () => {
          toast.success("Service modifié");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
      }
    );
  };

  const handleCancel = () => {
    setForm({
      slug: service.slug ?? "",
      title: service.title,
      icon: service.icon ?? "Sparkles",
      category: service.category,
      featured: !!service.featured,
      short: service.short ?? "",
      long: service.long ?? "",
      color: service.color ?? "#E07856",
      features: service.features ?? [],
      process: service.process ?? [],
    });
    setIsEditing(false);
  };

  return (
    <>
      <AdminDetailActions
        isEditing={isEditing}
        isPending={updateMutation.isPending}
        backLabel="Retour"
        onBack={() => navigate({ to: "/services" })}
        onCancel={handleCancel}
        onSave={handleSave}
        onStartEdit={() => setIsEditing(true)}
        onDelete={() => setToDelete(true)}
      />

      <ServiceContentCards
        service={service}
        isEditing={isEditing}
        form={form}
        onChangeForm={setForm}
      />

      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          removeMutation.mutate(service.id, {
            onSuccess: () => {
              toast.success("Service supprimé");
              navigate({ to: "/services" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${service.title}" ?`}
      />
    </>
  );
}
