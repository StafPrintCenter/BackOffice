import { TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { APIAdminStat, AdminStatPayload } from "@/data/stats";

interface Props {
  stat: APIAdminStat;
  isEditing: boolean;
  form: AdminStatPayload;
  onChangeForm: (form: AdminStatPayload) => void;
}

export function StatContentCard({ stat, isEditing, form, onChangeForm }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b pb-4"><TrendingUp className="h-5 w-5 text-primary" /><h2 className="font-display text-lg font-semibold">Chiffre clé</h2></div>
      <div className="mt-6 space-y-5">
        {isEditing ? (
          <>
            <div><Label htmlFor="label">Libellé d'affichage</Label><Input id="label" value={form.label} onChange={(event) => onChangeForm({ ...form, label: event.target.value })} className="mt-1.5" /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="value">Valeur numérique</Label><Input id="value" type="number" value={form.value} onChange={(event) => onChangeForm({ ...form, value: Number(event.target.value) })} className="mt-1.5" /></div>
              <div><Label htmlFor="suffix">Suffixe (ex: %, +, k, M)</Label><Input id="suffix" value={form.suffix} onChange={(event) => onChangeForm({ ...form, suffix: event.target.value })} className="mt-1.5" /></div>
            </div>
          </>
        ) : (
          <div className="rounded-xl border bg-muted/20 p-8 text-center">
            <div className="font-display text-6xl font-bold tracking-tight text-primary">{stat.value}<span className="text-4xl text-primary/80">{stat.suffix}</span></div>
            <div className="mt-3 text-lg font-medium text-foreground">{stat.label}</div>
          </div>
        )}
      </div>
    </div>
  );
}
