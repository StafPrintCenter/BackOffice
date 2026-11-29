import { Calendar, Key, Layers } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STAT_KEYS, type APIAdminStat, type AdminStatPayload, type StatKeyType } from "@/data/stats";

interface Props {
  stat: APIAdminStat;
  form: AdminStatPayload;
  isEditing: boolean;
  currentKeyLabel: string;
  onChangeForm: (form: AdminStatPayload) => void;
}

export function StatSidebarCards({ stat, form, isEditing, currentKeyLabel, onChangeForm }: Props) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 border-b pb-3 mb-4"><Layers className="h-4 w-4 text-primary" /><h3 className="font-display text-sm font-semibold">Configuration</h3></div>
        <div className="space-y-4 text-sm">
          <div>
            <Label htmlFor="key" className="text-xs text-muted-foreground">Clé d'identification</Label>
            {isEditing ? (
              <Select value={form.key} onValueChange={(value) => onChangeForm({ ...form, key: value as StatKeyType })}>
                <SelectTrigger id="key" className="mt-1 text-sm"><SelectValue /></SelectTrigger>
                <SelectContent>{STAT_KEYS.map((key) => <SelectItem key={key.value} value={key.value}>{key.label}</SelectItem>)}</SelectContent>
              </Select>
            ) : <div className="mt-1 flex items-center gap-1.5"><Key className="h-3.5 w-3.5 text-muted-foreground" /><span className="font-medium text-foreground">{currentKeyLabel}</span></div>}
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Clé système (slug)</Label>
            <div className="mt-1"><code className="inline-block rounded-md bg-muted px-2.5 py-1 text-xs font-mono font-semibold text-foreground">{isEditing ? form.key : stat.key}</code></div>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 border-b pb-3 mb-4"><Calendar className="h-4 w-4 text-primary" /><h3 className="font-display text-sm font-semibold">Métadonnées</h3></div>
        <div className="space-y-3 text-xs text-muted-foreground">
          <Metadata label="Créée le" value={stat.createdAt} />
          <Metadata label="Modifiée le" value={stat.updatedAt} />
        </div>
      </div>
    </div>
  );
}

function Metadata({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span>{label}</span><span className="font-medium text-foreground">{new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}</span></div>;
}
