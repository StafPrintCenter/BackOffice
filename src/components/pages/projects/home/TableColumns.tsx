import type { Column } from "@/components/site/DataTable";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminProject } from "@/data/projects";

export function getProjectTableColumns(categories: APIAdminCategory[]): Column<APIAdminProject>[] {
  return [
    {
      key: "cover",
      label: "",
      render: (project) => (
        <img src={project.cover} alt="" className="h-10 w-14 rounded object-cover" />
      ),
    },
    {
      key: "title",
      label: "Titre",
      render: (project) => <div className="font-medium">{project.title}</div>,
    },
    {
      key: "category",
      label: "Catégorie",
      render: (project) => {
        const match = categories.find(
          (category) =>
            category.id === project.categoryId ||
            category.name.toLowerCase() ===
              (typeof project.category === "string" ? project.category.toLowerCase() : ""),
        );
        const colorClass = match?.colorClass || "bg-slate-100 text-slate-700";
        const categoryName =
          typeof project.category === "string" ? project.category : match?.name || "Sans catégorie";

        return (
          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${colorClass}`}>
            {categoryName}
          </span>
        );
      },
    },
    { key: "client", label: "Client" },
    {
      key: "isPublic",
      label: "Visibilité",
      render: (project) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            project.isPublic
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
              : "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400"
          }`}
        >
          {project.isPublic ? "Public" : "Privé"}
        </span>
      ),
    },
  ];
}
