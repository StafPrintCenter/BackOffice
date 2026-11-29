import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  SERVICE_CATEGORIES,
  type APIAdminServiceListItem,
  type ServiceCategoryEnum,
} from "@/data/services";
import type { ServiceFormValues } from "./FormSchema";

interface ServiceFormDialogProps {
  open: boolean;
  row?: APIAdminServiceListItem;
  form: ServiceFormValues;
  errors: Record<string, string>;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (form: ServiceFormValues) => void;
  onSubmit: () => void;
}

export function ServiceFormDialog({
  open,
  row,
  form,
  errors,
  isPending,
  onOpenChange,
  onChange,
  onSubmit,
}: ServiceFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{row ? "Modifier le service" : "Nouveau service"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Titre</Label>
              <Input
                value={form.title}
                onChange={(e) => onChange({ ...form, title: e.target.value })}
              />
              {errors.title && <p className="text-xs text-destructive mt-1">{errors.title}</p>}
            </div>
            <div>
              <Label>Slug (optionnel)</Label>
              <Input
                value={form.slug}
                onChange={(e) => onChange({ ...form, slug: e.target.value })}
              />
              {errors.slug && <p className="text-xs text-destructive mt-1">{errors.slug}</p>}
            </div>
            <div>
              <Label>Catégorie</Label>
              <select
                value={form.category}
                onChange={(e) =>
                  onChange({ ...form, category: e.target.value as ServiceCategoryEnum })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-medium"
              >
                {SERVICE_CATEGORIES.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-xs text-destructive mt-1">{errors.category}</p>
              )}
            </div>
            <div>
              <Label>Icône (Lucide)</Label>
              <Input
                value={form.icon}
                onChange={(e) => onChange({ ...form, icon: e.target.value })}
                placeholder="Printer"
              />
              {errors.icon && <p className="text-xs text-destructive mt-1">{errors.icon}</p>}
            </div>
            <div>
              <Label>Couleur (HEX)</Label>
              <Input
                value={form.color}
                onChange={(e) => onChange({ ...form, color: e.target.value })}
              />
              {errors.color && <p className="text-xs text-destructive mt-1">{errors.color}</p>}
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <Label className="cursor-pointer">En vedette</Label>
              <Switch
                checked={form.featured}
                onCheckedChange={(featured) => onChange({ ...form, featured })}
              />
            </div>
          </div>
          <div>
            <Label>Description courte</Label>
            <Input
              value={form.short}
              onChange={(e) => onChange({ ...form, short: e.target.value })}
            />
            {errors.short && <p className="text-xs text-destructive mt-1">{errors.short}</p>}
          </div>
          <div>
            <Label>Description longue</Label>
            <Textarea
              rows={5}
              value={form.long}
              onChange={(e) => onChange({ ...form, long: e.target.value })}
            />
            {errors.long && <p className="text-xs text-destructive mt-1">{errors.long}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={onSubmit} disabled={isPending}>
            {row ? "Enregistrer" : "Créer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
