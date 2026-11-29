import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STAT_KEYS, type APIAdminStat, type StatKeyType } from "@/data/stats";
import type { StatFormValues } from "./FormSchema";

interface StatFormDialogProps {
  open: boolean;
  stat?: APIAdminStat;
  form: StatFormValues;
  errors: Record<string, string>;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (form: StatFormValues) => void;
  onSubmit: () => void;
}

export function StatFormDialog({
  open,
  stat,
  form,
  errors,
  isPending,
  onOpenChange,
  onChange,
  onSubmit,
}: StatFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{stat ? "Modifier la statistique" : "Nouvelle statistique"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Libellé</Label>
            <Input
              value={form.label}
              onChange={(event) => onChange({ ...form, label: event.target.value })}
              placeholder="ex: Projets réalisés"
            />
            {errors.label && <p className="text-xs text-destructive mt-1">{errors.label}</p>}
          </div>
          <div>
            <Label>Clé de statistique</Label>
            <Select
              value={form.key}
              onValueChange={(value) => onChange({ ...form, key: value as StatKeyType })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choisir une clé" />
              </SelectTrigger>
              <SelectContent>
                {STAT_KEYS.map((key) => (
                  <SelectItem key={key.value} value={key.value}>
                    {key.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.key && <p className="text-xs text-destructive mt-1">{errors.key}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Valeur</Label>
              <Input
                type="number"
                value={form.value}
                onChange={(event) => onChange({ ...form, value: Number(event.target.value) })}
              />
              {errors.value && <p className="text-xs text-destructive mt-1">{errors.value}</p>}
            </div>
            <div>
              <Label>Suffixe</Label>
              <Input
                value={form.suffix}
                onChange={(event) => onChange({ ...form, suffix: event.target.value })}
                placeholder="ex: +, %, ans"
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={onSubmit} disabled={isPending}>
            {stat ? "Enregistrer" : "Créer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
