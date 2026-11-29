import { Calendar, Key, Layers, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  STAT_KEYS,
  type APIAdminStat,
  type AdminStatPayload,
  type StatKeyType,
} from "@/data/stats";

interface StatContentCardsProps {
  stat: APIAdminStat;
  form: AdminStatPayload;
  isEditing: boolean;
  currentKeyLabel: string;
  onChangeForm: (form: AdminStatPayload) => void;
}

export function StatContentCards({
  stat,
  form,
  isEditing,
  currentKeyLabel,
  onChangeForm,
}: StatContentCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-semibold">Chiffre clé</h2>
          </div>
          <div className="mt-6 space-y-5">
            {isEditing ? (
              <>
                <div>
                  <Label htmlFor="label">Libellé d'affichage</Label>
                  <Input
                    id="label"
                    value={form.label}
                    onChange={(event) => onChangeForm({ ...form, label: event.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="value">Valeur numérique</Label>
                    <Input
                      id="value"
                      type="number"
                      value={form.value}
                      onChange={(event) =>
                        onChangeForm({ ...form, value: Number(event.target.value) })
                      }
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="suffix">Suffixe (ex: %, +, k, M)</Label>
                    <Input
                      id="suffix"
                      value={form.suffix}
                      onChange={(event) => onChangeForm({ ...form, suffix: event.target.value })}
                      className="mt-1.5"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-xl border bg-muted/20 p-8 text-center">
                <div className="font-display text-6xl font-bold tracking-tight text-primary">
                  {stat.value}
                  <span className="text-4xl text-primary/80">{stat.suffix}</span>
                </div>
                <div className="mt-3 text-lg font-medium text-foreground">{stat.label}</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="space-y-6 lg:col-span-1">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-3 mb-4">
            <Layers className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold">Configuration</h3>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <Label htmlFor="key" className="text-xs text-muted-foreground">
                Clé d'identification
              </Label>
              {isEditing ? (
                <Select
                  value={form.key}
                  onValueChange={(value) => onChangeForm({ ...form, key: value as StatKeyType })}
                >
                  <SelectTrigger id="key" className="mt-1 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STAT_KEYS.map((key) => (
                      <SelectItem key={key.value} value={key.value}>
                        {key.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="mt-1 flex items-center gap-1.5">
                  <Key className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="font-medium text-foreground">{currentKeyLabel}</span>
                </div>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Clé système (slug)</Label>
              <div className="mt-1">
                <code className="inline-block rounded-md bg-muted px-2.5 py-1 text-xs font-mono font-semibold text-foreground">
                  {isEditing ? form.key : stat.key}
                </code>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-3 mb-4">
            <Calendar className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold">Métadonnées</h3>
          </div>
          <div className="space-y-3 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Créée le</span>
              <span className="font-medium text-foreground">
                {new Date(stat.createdAt).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Modifiée le</span>
              <span className="font-medium text-foreground">
                {new Date(stat.updatedAt).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
