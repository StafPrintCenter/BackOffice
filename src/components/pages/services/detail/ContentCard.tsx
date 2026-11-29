import { Wrench } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AdminServicePayload, APIAdminServiceDetail } from "@/data/services";

interface Props {
  service: APIAdminServiceDetail;
  isEditing: boolean;
  form: AdminServicePayload;
  onChangeForm: (form: AdminServicePayload) => void;
}

export function ServiceContentCard({ service, isEditing, form, onChangeForm }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b pb-4">
        <Wrench className="h-5 w-5 text-primary" />
        <h2 className="font-display text-lg font-semibold">Contenu du service</h2>
      </div>
      <div className="mt-6 space-y-4">
        <div>
          <Label htmlFor="title">Titre du service</Label>
          {isEditing ? (
            <Input id="title" value={form.title} onChange={(event) => onChangeForm({ ...form, title: event.target.value })} className="mt-1.5" />
          ) : <h1 className="mt-1.5 font-display text-2xl font-bold">{service.title}</h1>}
        </div>
        <div>
          <Label htmlFor="short">Description courte</Label>
          {isEditing ? (
            <Input id="short" value={form.short} onChange={(event) => onChangeForm({ ...form, short: event.target.value })} className="mt-1.5" />
          ) : <p className="mt-1.5 text-sm text-muted-foreground">{service.short || "Aucune description courte."}</p>}
        </div>
        <div>
          <Label htmlFor="long">Description détaillée</Label>
          {isEditing ? (
            <Textarea id="long" rows={8} value={form.long} onChange={(event) => onChangeForm({ ...form, long: event.target.value })} className="mt-1.5" />
          ) : (
            <div className="mt-1.5 rounded-xl border bg-muted/20 p-4 text-sm leading-relaxed whitespace-pre-wrap">
              {service.long || "Aucune description détaillée."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
