import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  ResourceContentCard,
  ResourceDetailHeader,
  ResourceSettingsSidebarCard,
  toResourceForm,
  toResourcePayload,
} from "@/components/pages/resources/detail";
import { adminResourcePayloadSchema } from "@/data/resources";
import { SITE } from "@/data/site";
import {
  fetchAdminResourceFileLink,
  fetchAdminResourceById,
  useAdminResourceDetail,
  useDeleteAdminResource,
  useSetAdminResourceVisibility,
  useUpdateAdminResource,
} from "@/stores/useResourcesStore";
import type { ResourceFormValues } from "@/components/pages/resources/home/FormFields";

export const Route = createFileRoute("/_admin/ressources/$id")({
  loader: async ({ params }) => ({ item: await fetchAdminResourceById(params.id) }),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.item?.title ? `Ressource : ${loaderData.item.title} | ${SITE.name}` : `Détail ressource | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResourceDetail,
});

function ResourceDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: resource, isLoading } = useAdminResourceDetail(id);
  const updateMutation = useUpdateAdminResource();
  const visibilityMutation = useSetAdminResourceVisibility();
  const removeMutation = useDeleteAdminResource();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<ResourceFormValues | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState(false);
  const [isResolvingFile, setIsResolvingFile] = useState(false);

  useEffect(() => {
    if (resource && !isEditing) setForm(toResourceForm(resource));
  }, [resource, isEditing]);

  if (isLoading) {
    return <div className="flex items-center justify-center py-24 text-muted-foreground"><Loader2 className="mr-2 h-5 w-5 animate-spin" />Chargement...</div>;
  }

  if (!resource || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/ressources" })}>Retour</Button>
        </div>
        <p className="text-muted-foreground">Ressource introuvable.</p>
      </>
    );
  }

  const handleCancel = () => {
    setForm(toResourceForm(resource));
    setErrors({});
    setIsEditing(false);
  };

  const handleSave = () => {
    const parsed = adminResourcePayloadSchema.safeParse(toResourcePayload(form));
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    updateMutation.mutate(
      { id: resource.id, payload: parsed.data },
      {
        onSuccess: () => {
          toast.success("Ressource modifiée");
          setIsEditing(false);
        },
        onError: (error) => toast.error(error instanceof Error ? error.message : "Erreur lors de la modification"),
      },
    );
  };

  const handleToggleVisibility = () => {
    visibilityMutation.mutate(
      { id: resource.id, isActive: !resource.isActive },
      {
        onSuccess: () => toast.success(resource.isActive ? "Ressource désactivée" : "Ressource activée"),
        onError: (error) => toast.error(error instanceof Error ? error.message : "Erreur lors du changement de visibilité"),
      },
    );
  };

  const resolveFileLink = async () => {
    if (!resource.downloadUrl || isResolvingFile) return null;
    setIsResolvingFile(true);
    try {
      return await fetchAdminResourceFileLink(resource.downloadUrl);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Impossible de générer le lien du fichier");
      return null;
    } finally {
      setIsResolvingFile(false);
    }
  };

  const handleDownload = async () => {
    const file = await resolveFileLink();
    if (!file) return;
    const link = document.createElement("a");
    link.href = file.url;
    link.download = file.fileName || resource.downloadFileName || resource.title;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <>
      <ResourceDetailHeader
        isEditing={isEditing}
        isPending={updateMutation.isPending}
        isActive={resource.isActive}
        visibilityPending={visibilityMutation.isPending}
        onBack={() => navigate({ to: "/ressources" })}
        onCancel={handleCancel}
        onSave={handleSave}
        onEdit={() => { setErrors({}); setIsEditing(true); }}
        onDelete={() => setToDelete(true)}
        onToggleVisibility={handleToggleVisibility}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ResourceContentCard
            isEditing={isEditing}
            form={form}
            onChangeForm={setForm}
            errors={errors}
            fileName={resource.downloadFileName}
          />
        </div>
        <div className="lg:col-span-1">
          <ResourceSettingsSidebarCard
            resource={resource}
            downloadAvailable={Boolean(resource.downloadUrl)}
            isResolvingFile={isResolvingFile}
            onDownload={handleDownload}
          />
        </div>
      </div>

      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => removeMutation.mutate(resource.id, {
          onSuccess: () => {
            toast.success("Ressource supprimée");
            navigate({ to: "/ressources" });
          },
          onError: (error) => toast.error(error instanceof Error ? error.message : "Erreur lors de la suppression"),
        })}
        title={`Supprimer « ${resource.title} » ?`}
      />
    </>
  );
}
