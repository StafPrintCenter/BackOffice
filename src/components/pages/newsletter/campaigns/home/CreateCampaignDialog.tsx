import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RichTextEditor } from "@/components/site";
import { getNewsletterSubscriberSourceLabel, NEWSLETTER_SUBSCRIBER_SOURCES } from "@/data/newsletterSubscriber";
import type { NewsletterCampaignFormValues } from "./FormSchema";

type CategoryOption = { id: string; name: string };

export function CreateCampaignDialog({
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
  form: NewsletterCampaignFormValues;
  errors: Record<string, string>;
  categories: CategoryOption[];
  isPending: boolean;
  onChange: (form: NewsletterCampaignFormValues) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogHeader><DialogTitle>Nouvelle campagne</DialogTitle></DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Sujet *</Label>
            <Input value={form.subject} onChange={(event) => onChange({ ...form, subject: event.target.value })} placeholder="Ex: Découvrez nos nouveautés du mois !" />
            {errors.subject && <p className="mt-1 text-xs font-medium text-destructive">{errors.subject}</p>}
          </div>
          <div>
            <Label>Catégorie (optionnel)</Label>
            <select
              value={form.category_id}
              onChange={(event) => onChange({ ...form, category_id: event.target.value })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">- Aucune -</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Sources ciblées</legend>
            <p className="text-xs text-muted-foreground">Aucune sélection signifie que toutes les sources seront ciblées.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {NEWSLETTER_SUBSCRIBER_SOURCES.map((source) => (
                <label key={source} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={form.sources?.includes(source) ?? false}
                    onCheckedChange={(checked) => onChange({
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
            <Label className="mb-1.5 block">Contenu du message *</Label>
            <RichTextEditor
              value={form.body}
              onChange={(body) => onChange({ ...form, body })}
              placeholder="Rédigez le contenu de votre email ici..."
              minHeightClassName="min-h-[220px]"
            />
            {errors.body && <p className="mt-1 text-xs font-medium text-destructive">{errors.body}</p>}
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
          <Button onClick={onSubmit} disabled={isPending}>Créer en brouillon</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
