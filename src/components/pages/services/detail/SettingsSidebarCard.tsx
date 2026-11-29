import { Layers, Sparkles, Star, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  getServiceCategoryConfig,
  SERVICE_CATEGORIES,
  type AdminServicePayload,
  type APIAdminServiceDetail,
  type ServiceCategoryEnum,
} from "@/data/services";

interface Props {
  service: APIAdminServiceDetail;
  isEditing: boolean;
  form: AdminServicePayload;
  onChangeForm: (form: AdminServicePayload) => void;
}

export function ServiceSettingsSidebarCard({ service, isEditing, form, onChangeForm }: Props) {
  const categoryConfig = getServiceCategoryConfig(service.category);

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b pb-4 mb-4">
        <Layers className="h-5 w-5 text-primary" />
        <h2 className="font-display text-lg font-semibold">Paramètres</h2>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border p-3">
          <Label htmlFor="featured" className="flex items-center gap-2 cursor-pointer font-medium text-sm">
            <Star className="h-4 w-4 text-amber-500" /><span>Mettre en vedette</span>
          </Label>
          {isEditing ? (
            <Switch id="featured" checked={form.featured} onCheckedChange={(featured) => onChangeForm({ ...form, featured })} />
          ) : (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${service.featured ? "bg-amber-500/10 text-amber-600" : "bg-muted text-muted-foreground"}`}>
              {service.featured ? "Oui" : "Non"}
            </span>
          )}
        </div>
        <div>
          <Label htmlFor="category" className="text-xs text-muted-foreground">Catégorie de Service</Label>
          {isEditing ? (
            <select
              id="category"
              value={form.category}
              onChange={(event) => onChangeForm({ ...form, category: event.target.value as ServiceCategoryEnum })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {SERVICE_CATEGORIES.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
            </select>
          ) : (
            <div className="mt-1">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold capitalize ${categoryConfig.badgeClass}`}>
                <Tag className="h-3 w-3" />{categoryConfig.label}
              </span>
            </div>
          )}
        </div>
        <Field label="Slug URL">
          {isEditing ? (
            <Input value={form.slug} onChange={(event) => onChangeForm({ ...form, slug: event.target.value })} className="mt-1 font-mono text-xs" />
          ) : <Value>{service.slug}</Value>}
        </Field>
        <Field label="Icône (Lucide)">
          {isEditing ? (
            <Input value={form.icon} onChange={(event) => onChangeForm({ ...form, icon: event.target.value })} className="mt-1 font-mono text-xs" />
          ) : <div className="mt-1 text-sm font-medium flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><span>{service.icon || "Sparkles"}</span></div>}
        </Field>
        <Field label="Couleur (HEX)">
          {isEditing ? (
            <div className="flex gap-2 mt-1">
              <input type="color" value={form.color} onChange={(event) => onChangeForm({ ...form, color: event.target.value })} className="h-9 w-9 rounded border cursor-pointer p-1" />
              <Input value={form.color} onChange={(event) => onChangeForm({ ...form, color: event.target.value })} className="font-mono text-xs" />
            </div>
          ) : <div className="mt-1 flex items-center gap-2"><span className="h-5 w-5 rounded-md border shadow-sm" style={{ backgroundColor: service.color }} /><code className="text-xs">{service.color}</code></div>}
        </Field>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><Label className="text-xs text-muted-foreground">{label}</Label>{children}</div>;
}

function Value({ children }: { children: React.ReactNode }) {
  return <div className="mt-1 font-mono text-xs text-foreground bg-muted/30 p-2 rounded-md truncate">{children}</div>;
}
