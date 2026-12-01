import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { ReviewFormValues } from "./FormSchema";

type CategoryOption = { id: string; name: string };

export function CreateReviewFormDialog({
  open,
  onOpenChange,
  form,
  errors,
  categories,
  isPending,
  onChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  form: ReviewFormValues;
  errors: Record<string, string>;
  categories: CategoryOption[];
  isPending: boolean;
  onChange: (form: ReviewFormValues) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader><DialogTitle>Nouveau formulaire</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Titre</Label>
            <Input value={form.title} onChange={(event) => onChange({ ...form, title: event.target.value })} />
            {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title}</p>}
          </div>
          <div>
            <Label>Description</Label>
            <Textarea rows={3} value={form.description} onChange={(event) => onChange({ ...form, description: event.target.value })} />
            {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Catégorie (optionnel)</Label>
              <select
                value={form.category_id}
                onChange={(event) => onChange({ ...form, category_id: event.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">- Aucune -</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>
            <div>
              <Label>Expire le (optionnel)</Label>
              <Input type="datetime-local" value={form.expires_at} onChange={(event) => onChange({ ...form, expires_at: event.target.value })} />
            </div>
            <div>
              <Label>Nombre max. de réponses (optionnel)</Label>
              <Input
                type="number"
                min={0}
                value={form.max_responses ?? ""}
                onChange={(event) => onChange({ ...form, max_responses: event.target.value === "" ? undefined : Number(event.target.value) })}
              />
            </div>
            <div className="flex items-end gap-3">
              <Label className="mb-2">Réponses modifiables</Label>
              <Switch checked={form.allow_response_edit} onCheckedChange={(value) => onChange({ ...form, allow_response_edit: value })} />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={onSubmit} disabled={isPending}>Créer en brouillon</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
