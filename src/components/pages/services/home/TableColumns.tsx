import { getServiceCategoryConfig } from "@/data/services";
import type { APIAdminServiceListItem } from "@/data/services";
import type { Column } from "@/components/site/DataTable";

export const serviceTableColumns: Column<APIAdminServiceListItem>[] = [
  {
    key: "title",
    label: "Titre",
    render: (service) => (
      <div className="max-w-45 sm:max-w-xs md:max-w-md">
        <div className="sm:hidden flex items-baseline gap-1.5 truncate text-sm">
          <span className="font-medium truncate">{service.title}</span>
          {service.slug && (
            <span className="text-xs text-muted-foreground truncate">({service.slug})</span>
          )}
        </div>
        <div className="hidden sm:block">
          <div className="font-medium leading-snug">{service.title}</div>
          {service.slug && (
            <span className="font-mono text-xs font-medium text-primary">{service.slug}</span>
          )}
        </div>
      </div>
    ),
  },
  {
    key: "category",
    label: "Catégorie",
    render: (service) => {
      const categoryConfig = getServiceCategoryConfig(service.category);
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-semibold capitalize ${categoryConfig.badgeClass}`}
        >
          {categoryConfig.label}
        </span>
      );
    },
  },
  {
    key: "featured",
    label: "En vedette",
    render: (service) =>
      service.featured ? (
        <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-600">
          Oui
        </span>
      ) : (
        <span className="text-xs text-muted-foreground">-</span>
      ),
  },
  {
    key: "short",
    label: "Description",
    render: (service) => (
      <div className="max-w-md text-muted-foreground line-clamp-1">{service.short}</div>
    ),
  },
];
