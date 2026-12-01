import type { Column } from "@/components/site/DataTable";
import { DataTable } from "@/components/site";
import type { APIAdminShortLinkListItem } from "@/data/shortlinks";
import { SHORT_LINK_CATEGORIES } from "@/data/shortlinks";

export function ShortLinkTable({
  items,
  isLoading,
  categories,
  onCreate,
  onEdit,
  onDelete,
  onView,
}: {
  items: APIAdminShortLinkListItem[];
  isLoading: boolean;
  categories: { id: string; slug: string; name: string; colorClass?: string | null }[];
  onCreate: () => void;
  onEdit: (row: APIAdminShortLinkListItem) => void;
  onDelete: (row: APIAdminShortLinkListItem) => void;
  onView: (row: APIAdminShortLinkListItem) => void;
}) {
  const columns: Column<APIAdminShortLinkListItem>[] = [
    {
      key: "alias",
      label: "Alias",
      render: (row) => (
        <span className="font-mono text-xs font-medium text-primary">/{row.alias}</span>
      ),
    },
    {
      key: "longUrl",
      label: "URL cible",
      render: (row) => (
        <span className="line-clamp-1 max-w-xs truncate text-xs text-muted-foreground">
          {row.longUrl}
        </span>
      ),
    },
    {
      key: "category",
      label: "Catégorie",
      render: (row) => {
        const category = categories.find(
          (item) =>
            item.slug === row.category ||
            item.id === row.category ||
            item.name.toLowerCase() === row.category.toLowerCase(),
        );
        const fallbackLabel =
          SHORT_LINK_CATEGORIES.find((item) => item.value === row.category)?.label ?? row.category;
        return (
          <span
            className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ${category?.colorClass || "bg-slate-100 text-slate-700"}`}
          >
            {category?.name || fallbackLabel}
          </span>
        );
      },
    },
    { key: "clicksCount", label: "Clics", render: (row) => <b>{row.clicksCount}</b> },
    {
      key: "isActive",
      label: "Statut",
      render: (row) => (
        <span
          className={`rounded-full px-2 py-0.5 text-xs ${row.isActive ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}
        >
          {row.isActive ? "Actif" : "Inactif"}
        </span>
      ),
    },
  ];

  return (
    <DataTable
      data={items}
      isLoading={isLoading}
      searchKeys={["alias", "longUrl", "category"]}
      createLabel="Nouveau lien"
      onCreate={onCreate}
      onEdit={onEdit}
      onDelete={onDelete}
      onView={onView}
      columns={columns}
    />
  );
}
