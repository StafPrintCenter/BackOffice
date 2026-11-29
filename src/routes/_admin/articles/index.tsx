import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import { useAdminArticlesList, useDeleteAdminArticle, useAdminCategoriesList, fetchAdminArticleById } from "@/stores";
import type { APIAdminArticleDetail, APIAdminArticleListItem } from "@/data/articles";
import { SITE } from "@/data/site";
import { ArticleCreateModal, getArticleTableColumns } from "@/components/pages/articles/home";

export const Route = createFileRoute("/_admin/articles/")({
  head: () => ({
    meta: [
      { title: `Articles | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminArticles,
});

function AdminArticles() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminArticlesList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });

  const removeMutation = useDeleteAdminArticle();

  const [createOpen, setCreateOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<APIAdminArticleDetail>();
  const [toDelete, setToDelete] = useState<APIAdminArticleListItem | null>(null);

  const columns = useMemo(() => getArticleTableColumns(categories), [categories]);

  const openCreate = () => {
    setSelectedArticle(undefined);
    setCreateOpen(true);
  };

  const openEdit = async (row: APIAdminArticleListItem) => {
    try {
      const article = await fetchAdminArticleById(row.id);
      if (!article) {
        toast.error("Article introuvable.");
        return;
      }
      setSelectedArticle(article);
      setCreateOpen(true);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Impossible de charger l'article."));
    }
  };

  return (
    <>
      <PageHeader title="Articles" description="Blog du site." />

      <DataTable<APIAdminArticleListItem>
        data={items}
        isLoading={isLoading}
        searchKeys={["title", "category", "author"]}
        createLabel="Nouvel article"
        filterOptions={{
          category: categories
            .filter((category) => category.isArticleCategory)
            .map((category) => ({ value: category.slug, label: category.name })),
        }}
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/articles/$id", params: { id: r.id } })}
        onEdit={openEdit}
        onDelete={(r) => setToDelete(r)}
        columns={columns}
      />

      <ArticleCreateModal
        open={createOpen}
        article={selectedArticle}
        onOpenChange={(open) => {
          setCreateOpen(open);
          if (!open) setSelectedArticle(undefined);
        }}
        categories={categories}
      />

      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => {
              toast.success("Article supprimé");
              setToDelete(null);
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.title}" ?`}
      />
    </>
  );
}