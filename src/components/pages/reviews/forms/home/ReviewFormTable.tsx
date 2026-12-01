import { DataTable } from "@/components/site";
import type { APIAdminReviewFormListItem } from "@/data/reviewsForms";
import { REVIEW_FORM_STATUS_BADGES, REVIEW_FORM_STATUS_LABELS } from "@/data/reviewsForms";

type CategoryOption = { id: string; name: string; colorClass?: string | null };

export function ReviewFormTable({
  items,
  isLoading,
  categories,
  onView,
  onDelete,
  onCreate,
}: {
  items: APIAdminReviewFormListItem[];
  isLoading: boolean;
  categories: CategoryOption[];
  onView: (form: APIAdminReviewFormListItem) => void;
  onDelete: (form: APIAdminReviewFormListItem) => void;
  onCreate: () => void;
}) {
  return (
    <DataTable<APIAdminReviewFormListItem>
      data={items}
      isLoading={isLoading}
      searchKeys={["title", "description"]}
      createLabel="Nouveau formulaire"
      filterOptions={{ category_id: categories.map((category) => ({ value: category.id, label: category.name })) }}
      onCreate={onCreate}
      onView={onView}
      onDelete={onDelete}
      columns={[
        {
          key: "title",
          label: "Titre",
          render: (form) => (
            <div>
              <div className="font-medium">{form.title}</div>
              <div className="line-clamp-1 text-xs text-muted-foreground">{form.description}</div>
            </div>
          ),
        },
        {
          key: "category",
          label: "Catégorie",
          render: (form) => {
            if (!form.category) return <span className="text-xs text-muted-foreground">-</span>;
            const category = categories.find((item) => item.id === form.categoryId || item.name === form.category);
            return (
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${category?.colorClass ?? "bg-muted text-muted-foreground"}`}>
                {form.category}
              </span>
            );
          },
        },
        {
          key: "status",
          label: "Statut",
          render: (form) => (
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REVIEW_FORM_STATUS_BADGES[form.status] ?? "bg-muted text-muted-foreground"}`}>
              {REVIEW_FORM_STATUS_LABELS[form.status] ?? form.status}
            </span>
          ),
        },
        {
          key: "responsesCount",
          label: "Réponses",
          render: (form) => <span className="text-xs">{form.responsesCount}{form.maxResponses ? ` / ${form.maxResponses}` : ""}</span>,
        },
        {
          key: "expiresAt",
          label: "Expire le",
          render: (form) => form.expiresAt ? new Date(form.expiresAt).toLocaleDateString("fr-FR") : "-",
        },
      ]}
    />
  );
}
