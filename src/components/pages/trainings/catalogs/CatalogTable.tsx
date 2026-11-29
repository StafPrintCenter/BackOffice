import { DataTable } from "@/components/site";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminTrainingListItem } from "@/data/trainings";
import { getTrainingTableColumns } from "./TableColumns";

interface Props {
  items: APIAdminTrainingListItem[];
  themes: APIAdminCategory[];
  isLoading: boolean;
  onCreate: () => void;
  onView: (row: APIAdminTrainingListItem) => void;
  onEdit: (row: APIAdminTrainingListItem) => void;
  onDelete: (row: APIAdminTrainingListItem) => void;
}

export function TrainingCatalogTable({
  items,
  themes,
  isLoading,
  onCreate,
  onView,
  onEdit,
  onDelete,
}: Props) {
  return (
    <DataTable<APIAdminTrainingListItem>
      data={items}
      isLoading={isLoading}
      searchKeys={["title", "theme"]}
      createLabel="Nouvelle formation"
      filterOptions={{ category: themes.map((theme) => ({ value: theme.slug, label: theme.name })) }}
      onCreate={onCreate}
      onView={onView}
      onEdit={onEdit}
      onDelete={onDelete}
      columns={getTrainingTableColumns(themes)}
    />
  );
}
