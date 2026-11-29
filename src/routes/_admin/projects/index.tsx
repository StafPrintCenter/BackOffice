import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import {
  useAdminProjectsList,
  useCreateAdminProject,
  useDeleteAdminProject,
  useUpdateAdminProject,
} from "@/stores/useProjectsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import type { APIAdminProject } from "@/data/projects";
import { SITE } from "@/data/site";
import { ProjectCreateModal } from "@/components/pages/projects/home/CreateModal";
import { getProjectTableColumns } from "@/components/pages/projects/home/TableColumns";

export const Route = createFileRoute("/_admin/projects/")({
  head: () => ({
    meta: [
      { title: `Projets | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: AdminProjects,
});

function AdminProjects() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminProjectsList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100, context: "project" });

  const createMutation = useCreateAdminProject();
  const updateMutation = useUpdateAdminProject();
  const removeMutation = useDeleteAdminProject();

  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<APIAdminProject | null>(null);
  const [toDelete, setToDelete] = useState<APIAdminProject | null>(null);

  const openCreate = () => {
    setSelectedProject(null);
    setOpen(true);
  };

  const submit = (payload: Parameters<typeof createMutation.mutate>[0]) => {
    if (selectedProject) {
      updateMutation.mutate(
        { id: selectedProject.id, payload },
        {
          onSuccess: () => {
            toast.success("Projet modifié");
            setOpen(false);
            setSelectedProject(null);
          },
          onError: (error) =>
            toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
        },
      );
      return;
    }

    createMutation.mutate(payload, {
          onSuccess: () => {
            toast.success("Projet créé");
            setOpen(false);
          },
          onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
        });
  };

  return (
    <>
      <PageHeader title="Projets" description="Portfolio du site." />
      <DataTable<APIAdminProject>
        data={items}
        isLoading={isLoading}
        searchKeys={["title", "category", "client"]}
        createLabel="Nouveau projet"
        filterOptions={{
          category: categories.map((category) => ({
            value: category.slug,
            label: category.name,
          })),
        }}
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/projects/$id", params: { id: r.id } })}
        onEdit={(project) => {
          setSelectedProject(project);
          setOpen(true);
        }}
        onDelete={(r) => setToDelete(r)}
        columns={getProjectTableColumns(categories)}
      />

      <ProjectCreateModal
        open={open}
        project={selectedProject ?? undefined}
        categories={categories}
        isPending={createMutation.isPending || updateMutation.isPending}
        onOpenChange={(value) => {
          setOpen(value);
          if (!value) setSelectedProject(null);
        }}
        onSubmit={submit}
      />

      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => { toast.success("Projet supprimé"); setToDelete(null); },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.title}" ?`}
      />
    </>
  );
}