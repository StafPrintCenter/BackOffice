import { Calendar, CalendarClock, User, Users } from "lucide-react";
import type { ReactNode } from "react";
import { RichTextEditor } from "@/components/site";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { APIAdminNewsletterCampaignDetail, AdminNewsletterCampaignPayload } from "@/data/newsletterCampaigns";
import {
  NEWSLETTER_CAMPAIGN_STATUS_LABELS,
  NEWSLETTER_CAMPAIGN_STATUS_MAP,
} from "@/data/newsletterCampaigns";
import { getNewsletterSubscriberSourceLabel, NEWSLETTER_SUBSCRIBER_SOURCES } from "@/data/newsletterSubscriber";
import { formatShortDate } from "@/lib/formatDate";

type CategoryOption = { id: string; name: string; colorClass?: string | null };

export function CampaignContentCard({
  campaign,
  categories,
  isEditing,
  form,
  onChangeForm,
}: {
  campaign: APIAdminNewsletterCampaignDetail;
  categories: CategoryOption[];
  isEditing: boolean;
  form: AdminNewsletterCampaignPayload;
  onChangeForm: (form: AdminNewsletterCampaignPayload) => void;
}) {
  const matchedCategory = categories.find((category) => category.name.toLowerCase() === campaign.category?.toLowerCase());
  const categoryColorClass = matchedCategory?.colorClass || "bg-slate-100 text-slate-700";
  const statusColorClass = NEWSLETTER_CAMPAIGN_STATUS_MAP[campaign.status] ?? "bg-muted text-muted-foreground border-border";

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-medium ${statusColorClass}`}>
          {NEWSLETTER_CAMPAIGN_STATUS_LABELS[campaign.status] ?? campaign.status}
        </span>
        {campaign.category && (
          <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ${categoryColorClass}`}>{campaign.category}</span>
        )}
        {campaign.sources?.length ? campaign.sources.map((source) => (
          <span key={source} className="inline-flex items-center rounded-full border bg-muted px-2.5 py-0.5 text-muted-foreground">
            {getNewsletterSubscriberSourceLabel(source)}
          </span>
        )) : (
          <span className="inline-flex items-center rounded-full border bg-muted px-2.5 py-0.5 text-muted-foreground">Toutes les sources</span>
        )}
        <span className="inline-flex items-center gap-1 rounded-full border bg-muted px-2.5 py-0.5 text-muted-foreground">
          <User className="h-3 w-3" /> Par {campaign.sentBy}
        </span>
        {campaign.recipientsCount !== null && (
          <span className="inline-flex items-center gap-1 rounded-full border bg-muted px-2.5 py-0.5 text-muted-foreground">
            <Users className="h-3 w-3" /> {campaign.recipientsCount} destinataires
          </span>
        )}
      </div>
      {isEditing ? (
        <div className="space-y-4 rounded-2xl border bg-card p-6">
          <div>
            <Label>Sujet</Label>
            <Input value={form.subject} onChange={(event) => onChangeForm({ ...form, subject: event.target.value })} className="mt-1" />
          </div>
          <div>
            <Label>Catégorie</Label>
            <select
              value={form.category_id}
              onChange={(event) => onChangeForm({ ...form, category_id: event.target.value })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">- Aucune -</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Sources ciblées</legend>
            <p className="text-xs text-muted-foreground">
              {campaign.sources?.length
                ? "Au moins une source doit rester sélectionnée pour modifier le ciblage."
                : "Aucune sélection signifie que toutes les sources seront ciblées."}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {NEWSLETTER_SUBSCRIBER_SOURCES.map((source) => (
                <label key={source} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={form.sources?.includes(source) ?? false}
                    onCheckedChange={(checked) => onChangeForm({
                      ...form,
                      sources: checked === true
                        ? [...(form.sources ?? []), source]
                        : (form.sources ?? []).filter((item) => item !== source),
                    })}
                  />
                  {getNewsletterSubscriberSourceLabel(source)}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <Label className="mb-1.5 block">Contenu du message</Label>
            <RichTextEditor value={form.body} onChange={(body) => onChangeForm({ ...form, body })} minHeightClassName="min-h-[300px]" />
          </div>
        </div>
      ) : (
        <>
          <h1 className="font-display text-2xl font-bold md:text-3xl">{campaign.subject}</h1>
          <div className="rich-text-content rounded-2xl border bg-card p-6 leading-relaxed text-foreground" dangerouslySetInnerHTML={{ __html: campaign.body }} />
        </>
      )}
      {(campaign.scheduledAt || campaign.sentAt) && (
        <div className="grid gap-4 text-sm sm:grid-cols-2">
          {campaign.scheduledAt && (
            <DateCard icon={<CalendarClock className="h-3.5 w-3.5 text-amber-600" />} label="Programmée pour le" value={campaign.scheduledAt} />
          )}
          {campaign.sentAt && (
            <DateCard icon={<Calendar className="h-3.5 w-3.5 text-emerald-600" />} label="Envoyée le" value={campaign.sentAt} />
          )}
        </div>
      )}
    </div>
  );
}

function DateCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-card p-4">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">{icon} {label}</div>
      <div className="font-semibold text-foreground">{formatShortDate(value)}</div>
    </div>
  );
}
