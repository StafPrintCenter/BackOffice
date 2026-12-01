import { DataTable } from "@/components/site";
import {
  type APIAdminNewsletterCampaignListItem,
  NEWSLETTER_CAMPAIGN_STATUS_LABELS,
  NEWSLETTER_CAMPAIGN_STATUS_MAP,
} from "@/data/newsletterCampaigns";
import { getNewsletterSubscriberSourceLabel } from "@/data/newsletterSubscriber";

type CategoryOption = { id: string; name: string; colorClass?: string | null };

function statusBadge(status: string) {
  const colorClass = NEWSLETTER_CAMPAIGN_STATUS_MAP[status] ?? "bg-muted text-muted-foreground border-border";
  const label = NEWSLETTER_CAMPAIGN_STATUS_LABELS[status] ?? status;
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${colorClass}`}>{label}</span>;
}

export function CampaignTable({
  items,
  isLoading,
  categories,
  onCreate,
  onView,
  onDelete,
}: {
  items: APIAdminNewsletterCampaignListItem[];
  isLoading: boolean;
  categories: CategoryOption[];
  onCreate: () => void;
  onView: (campaign: APIAdminNewsletterCampaignListItem) => void;
  onDelete: (campaign: APIAdminNewsletterCampaignListItem) => void;
}) {
  return (
    <DataTable<APIAdminNewsletterCampaignListItem>
      data={items}
      isLoading={isLoading}
      searchKeys={["subject", "category"]}
      createLabel="Nouvelle campagne"
      onCreate={onCreate}
      onView={onView}
      onDelete={onDelete}
      columns={[
        { key: "subject", label: "Sujet", render: (campaign) => <div className="max-w-sm font-medium text-foreground">{campaign.subject}</div> },
        {
          key: "category",
          label: "Catégorie",
          render: (campaign) => {
            if (!campaign.category) return <span className="text-xs text-muted-foreground">-</span>;
            const match = categories.find((category) => category.name.toLowerCase() === campaign.category?.toLowerCase());
            return (
              <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ${match?.colorClass || "bg-slate-100 text-slate-700"}`}>
                {campaign.category}
              </span>
            );
          },
        },
        {
          key: "sources",
          label: "Sources",
          render: (campaign) => campaign.sources?.length ? (
            <div className="flex flex-wrap gap-1">
              {campaign.sources.map((source) => (
                <span key={source} className="rounded-full bg-muted px-2 py-0.5 text-[10px]">
                  {getNewsletterSubscriberSourceLabel(source)}
                </span>
              ))}
            </div>
          ) : <span className="text-xs text-muted-foreground">Toutes les sources</span>,
        },
        { key: "status", label: "Statut", render: (campaign) => statusBadge(campaign.status) },
        { key: "recipientsCount", label: "Destinataires", render: (campaign) => <span className="text-xs font-medium">{campaign.recipientsCount ?? "-"}</span> },
        {
          key: "scheduledAt",
          label: "Programmée le",
          render: (campaign) => campaign.scheduledAt ? (
            <span className="text-xs text-muted-foreground">
              {new Date(campaign.scheduledAt.replace("Z", "")).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}
            </span>
          ) : "-",
        },
      ]}
    />
  );
}
