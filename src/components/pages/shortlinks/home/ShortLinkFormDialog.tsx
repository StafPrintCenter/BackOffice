import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SHORT_LINK_CATEGORIES } from "@/data/shortlinks";
import type { ShortLinkFormValues } from "./FormSchema";

export function ShortLinkFormDialog({
  open,
  isEditing,
  form,
  errors,
  isPending,
  onOpenChange,
  onChange,
  onSubmit,
}: {
  open: boolean;
  isEditing: boolean;
  form: ShortLinkFormValues;
  errors: Record<string, string>;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (form: ShortLinkFormValues) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier le lien" : "Nouveau lien court"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>URL longue</Label>
            <Input
              value={form.long_url}
              onChange={(event) => onChange({ ...form, long_url: event.target.value })}
            />
            {errors.long_url && <p className="mt-1 text-xs text-destructive">{errors.long_url}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Alias (optionnel)</Label>
              <Input
                value={form.alias}
                onChange={(event) => onChange({ ...form, alias: event.target.value })}
              />
            </div>
            <div>
              <Label>Catégorie</Label>
              <select
                value={form.category}
                onChange={(event) => onChange({ ...form, category: event.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">- Choisir -</option>
                {SHORT_LINK_CATEGORIES.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-destructive">{errors.category}</p>
              )}
            </div>
            <div>
              <Label>Activation</Label>
              <Input
                type="date"
                value={form.activate_at}
                onChange={(event) => onChange({ ...form, activate_at: event.target.value })}
              />
            </div>
            <div>
              <Label>Expiration</Label>
              <Input
                type="date"
                value={form.expires_at}
                onChange={(event) => onChange({ ...form, expires_at: event.target.value })}
              />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <Label className="cursor-pointer">Actif</Label>
            <Switch
              checked={form.is_active}
              onCheckedChange={(value) => onChange({ ...form, is_active: value })}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={onSubmit} disabled={isPending}>
            {isEditing ? "Enregistrer" : "Créer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
