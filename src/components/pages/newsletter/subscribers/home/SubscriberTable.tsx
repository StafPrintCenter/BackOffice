import { DataTable } from "@/components/site";
import {
  getNewsletterSubscriberSourceLabel,
  type APIAdminNewsletterSubscriberListItem,
} from "@/data/newsletterSubscriber";

function statusBadge(subscriber: APIAdminNewsletterSubscriberListItem) {
  if (subscriber.isBlocked) {
    return <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">Bloqué</span>;
  }
  if (!subscriber.isActive) {
    return <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">Désabonné</span>;
  }
  return <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600">Actif</span>;
}

export function SubscriberTable({
  items,
  isLoading,
  categories,
  onView,
  onDelete,
}: {
  items: APIAdminNewsletterSubscriberListItem[];
  isLoading: boolean;
  categories: { id: string; slug: string; name: string }[];
  onView: (subscriber: APIAdminNewsletterSubscriberListItem) => void;
  onDelete: (subscriber: APIAdminNewsletterSubscriberListItem) => void;
}) {
  return (
    <DataTable<APIAdminNewsletterSubscriberListItem>
      data={items}
      isLoading={isLoading}
      searchKeys={["email", "firstName", "lastName"]}
      filterOptions={{
        category: categories.map((category) => ({ value: category.slug, label: category.name })),
      }}
      onView={onView}
      onDelete={onDelete}
      columns={[
        {
          key: "email",
          label: "Email",
          render: (subscriber) => (
            <div>
              <div className="font-medium">{subscriber.firstName} {subscriber.lastName}</div>
              <div className="text-xs text-muted-foreground">{subscriber.email}</div>
            </div>
          ),
        },
        {
          key: "source",
          label: "Source",
          render: (subscriber) => <span className="text-sm">{getNewsletterSubscriberSourceLabel(subscriber.source)}</span>,
        },
        {
          key: "categories",
          label: "Catégories",
          render: (subscriber) => (
            <div className="flex flex-wrap gap-1">
              {(subscriber.categories ?? []).length === 0
                ? <span className="text-xs text-muted-foreground">-</span>
                : (subscriber.categories ?? []).map((category) => (
                  <span key={category.id} className="rounded-full bg-muted px-2 py-0.5 text-[10px]">{category.name}</span>
                ))}
            </div>
          ),
        },
        { key: "status", label: "Statut", render: statusBadge },
        {
          key: "subscribedAt",
          label: "Abonné le",
          render: (subscriber) => (
            <span className="text-xs text-muted-foreground">
              {new Date(subscriber.createdAt.replace("Z", "")).toLocaleString("fr-FR", {
                dateStyle: "short",
                timeStyle: "medium",
              })}
            </span>
          ),
        },
      ]}
    />
  );
}
