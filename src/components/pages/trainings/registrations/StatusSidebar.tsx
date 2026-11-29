import { Pencil, Save, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STATUS_LABELS, type AdminTrainingRegistrationStatusPayload, type TrainingRegistrationStatus, getStatusBadge, getStatusLabel } from "@/data/trainingRegistrations";
import type { useAdminTrainingRegistrationDetail } from "@/stores/useTrainingRegistrationsStore";

type Registration = NonNullable<ReturnType<typeof useAdminTrainingRegistrationDetail>["item"]>;

interface Props {
  registration: Registration;
  form: AdminTrainingRegistrationStatusPayload;
  isEditing: boolean;
  isPending: boolean;
  onChange: (form: AdminTrainingRegistrationStatusPayload) => void;
  onStartEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
}

export function RegistrationStatusSidebar({ registration, form, isEditing, isPending, onChange, onStartEdit, onSave, onCancel }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b pb-3">
        <span className="font-display font-semibold text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Suivi de la candidature</span>
        {!isEditing && <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={onStartEdit}><Pencil className="h-3.5 w-3.5 mr-1" /> Modifier</Button>}
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs text-muted-foreground">Statut du dossier</Label>
          {isEditing ? (
            <Select value={form.status} onValueChange={(status) => onChange({ ...form, status: status as TrainingRegistrationStatus })}>
              <SelectTrigger className="mt-1 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>{Object.entries(STATUS_LABELS).map(([key, label]) => <SelectItem key={key} value={key} className="text-xs">{label}</SelectItem>)}</SelectContent>
            </Select>
          ) : <div className="mt-1.5"><span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getStatusBadge(registration.status)}`}>{getStatusLabel(registration.status)}</span></div>}
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">Notes administratives internes</Label>
          {isEditing ? <Textarea rows={6} value={form.admin_notes ?? ""} onChange={(event) => onChange({ ...form, admin_notes: event.target.value })} placeholder="Renseignez vos retours d'appels, suivis ou précisions..." className="mt-1 text-xs leading-relaxed" /> : <div className="mt-1.5 rounded-xl bg-muted/30 p-3 text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap border min-h-22.5">{registration.adminNotes || "Aucune note interne enregistrée."}</div>}
        </div>
        {isEditing && (
          <div className="flex gap-2 pt-2">
            <Button size="sm" className="flex-1 text-xs" onClick={onSave} disabled={isPending}>{isPending ? "Enregistrement..." : <><Save className="h-3.5 w-3.5 mr-1" /> Sauvegarder</>}</Button>
            <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={onCancel}><X className="h-3.5 w-3.5 mr-1" /> Annuler</Button>
          </div>
        )}
      </div>
    </div>
  );
}
