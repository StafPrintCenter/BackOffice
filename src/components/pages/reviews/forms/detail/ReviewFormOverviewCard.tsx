import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { AdminReviewFormPayload, APIAdminReviewFormDetail } from "@/data/reviewsForms";
import { REVIEW_FORM_STATUS_LABELS, getReviewFormStatusBadge } from "@/data/reviewsForms";

type CategoryOption = { id: string; name: string; colorClass?: string | null };

export function ReviewFormOverviewCard({
  reviewForm,
  categories,
  categoryClassName,
  isEditing,
  form,
  onChange,
}: {
  reviewForm: APIAdminReviewFormDetail;
  categories: CategoryOption[];
  categoryClassName?: string;
  isEditing: boolean;
  form: AdminReviewFormPayload;
  onChange: (form: AdminReviewFormPayload) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-medium ${getReviewFormStatusBadge(reviewForm.status)}`}>
          {REVIEW_FORM_STATUS_LABELS[reviewForm.status] ?? reviewForm.status}
        </span>
        {reviewForm.category && (
          <span className={`rounded-full px-2 py-0.5 font-medium ${categoryClassName ?? "bg-muted text-muted-foreground"}`}>
            {reviewForm.category}
          </span>
        )}
        <span className="rounded-full bg-muted px-2 py-0.5">Par {reviewForm.createdBy}</span>
        <span className="rounded-full bg-muted px-2 py-0.5">
          {reviewForm.responsesCount} réponse{reviewForm.responsesCount > 1 ? "s" : ""}
          {reviewForm.maxResponses ? ` / ${reviewForm.maxResponses}` : ""}
        </span>
      </div>
      {isEditing ? (
        <div className="space-y-4 rounded-2xl border bg-card p-6">
          <div><Label>Titre</Label><Input value={form.title} onChange={(event) => onChange({ ...form, title: event.target.value })} /></div>
          <div><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(event) => onChange({ ...form, description: event.target.value })} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Catégorie</Label>
              <select value={form.category_id} onChange={(event) => onChange({ ...form, category_id: event.target.value })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="">- Aucune -</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>
            <div><Label>Expire le</Label><Input type="datetime-local" value={form.expires_at ? form.expires_at.slice(0, 16) : ""} onChange={(event) => onChange({ ...form, expires_at: event.target.value })} /></div>
            <div>
              <Label>Nombre max. de réponses</Label>
              <Input type="number" min={0} value={form.max_responses ?? ""} onChange={(event) => onChange({ ...form, max_responses: event.target.value === "" ? undefined : Number(event.target.value) })} />
            </div>
            <div className="flex items-end gap-3"><Label className="mb-2">Réponses modifiables</Label><Switch checked={form.allow_response_edit} onCheckedChange={(value) => onChange({ ...form, allow_response_edit: value })} /></div>
          </div>
        </div>
      ) : (
        <>
          <h1 className="font-display text-3xl font-bold">{reviewForm.title}</h1>
          <p className="text-muted-foreground">{reviewForm.description}</p>
        </>
      )}
    </div>
  );
}
