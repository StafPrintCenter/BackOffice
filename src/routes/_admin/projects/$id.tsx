import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { AdminDetailActions } from "@/components/site/AdminDetailActions";
import { Button } from "@/components/ui/button";
import { useAdminProjectDetail, useUpdateAdminProject, useDeleteAdminProject } from "@/stores/useProjectsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import type { AdminProjectPayload } from "@/data/projects";
import { SITE } from "@/data/site";
import { ProjectContentCards } from "@/components/pages/projects/detail";

export const Route = createFileRoute("/_admin/projects/$id")({
  head: () => ({
    meta: [
      { title: `Projet | ${SITE.name}` },
      { name: "robots", content: "noindex" }
    ]
  }),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const { item: project, isLoading } = useAdminProjectDetail(id);
  const { items: categories } = useAdminCategoriesList({ perPage: 100, context: "project" });
  const updateMutation = useUpdateAdminProject();
  const removeMutation = useDeleteAdminProject();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminProjectPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (project && !form) {
      setForm({
        title: project.title,
        category_id: project.categoryId ?? "",
        client: project.client,
        cover: project.cover,
        description: project.description,
        is_public: project.isPublic ?? true,
      });
    }
  }, [project, form]);

  if (isLoading) {
    return (
      <>
        <div className="flex h-96 items-center justify-center text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin mr-2 text-primary" /> Chargement du projet...
        </div>
      </>
    );
  }

  if (!project || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/projects" })}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Retour aux projets
          </Button>
        </div>
        <div className="rounded-2xl border bg-card p-12 text-center">
          <p className="text-muted-foreground">Projet introuvable ou supprimé.</p>
        </div>
      </>
    );
  }

  const matchedCategory = categories.find(
    (c) => c.id === project.categoryId || c.name.toLowerCase() === (typeof project.category === "string" ? project.category.toLowerCase() : "")
  );
  const categoryColorClass = matchedCategory?.colorClass || "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
  const categoryName = typeof project.category === "string" ? project.category : matchedCategory?.name || "Sans catégorie";

  const handleSave = () => {
    updateMutation.mutate({ id: project.id, payload: form }, {
      onSuccess: () => {
        toast.success("Projet mis à jour avec succès");
        setIsEditing(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
    });
  };

  const handleCancel = () => {
    setForm({
      title: project.title,
      category_id: project.categoryId ?? "",
      client: project.client,
      cover: project.cover,
      description: project.description,
      is_public: project.isPublic ?? true,
    });
    setIsEditing(false);
  };

  return (
    <>
      {/* Barre d'actions supérieure */}
      <AdminDetailActions
        isEditing={isEditing}
        isPending={updateMutation.isPending}
        backLabel="Retour"
        onBack={() => navigate({ to: "/projects" })}
        onCancel={handleCancel}
        onSave={handleSave}
        onStartEdit={() => setIsEditing(true)}
        onDelete={() => setToDelete(true)}
      />

      <ProjectContentCards
        project={project}
        categories={categories}
        categoryName={categoryName}
        categoryColorClass={categoryColorClass}
        isEditing={isEditing}
        form={form}
        onChangeForm={setForm}
      />

      {/* Boîte de dialogue de confirmation de suppression */}
      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          removeMutation.mutate(project.id, {
            onSuccess: () => {
              toast.success("Projet supprimé");
              navigate({ to: "/projects" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${project.title}" ?`}
      />
    </>
  );
}