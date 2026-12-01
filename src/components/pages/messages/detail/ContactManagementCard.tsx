import { Pencil, Save, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CONTACT_STATUS_BADGES, CONTACT_STATUS_LABELS, type ContactStatus } from "@/data/contact";

export function ContactManagementCard({
  isEditing,
  isPending,
  status,
  notes,
  onEdit,
  onSave,
  onCancel,
  onStatusChange,
  onNotesChange,
}: {
  isEditing: boolean;
  isPending: boolean;
  status: ContactStatus;
  notes: string;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onStatusChange: (status: ContactStatus) => void;
  onNotesChange: (notes: string) => void;
}) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center justify-between border-b pb-3">
        <span className="font-display font-semibold">Suivi du ticket</span>
        {!isEditing && (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="mr-1 h-4 w-4" /> Modifier
          </Button>
        )}
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs text-muted-foreground">Statut actuel</Label>
          {isEditing ? (
            <Select value={status} onValueChange={(value) => onStatusChange(value as ContactStatus)}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Nouveau</SelectItem>
                <SelectItem value="in_progress">En cours</SelectItem>
                <SelectItem value="resolved">Résolu</SelectItem>
                <SelectItem value="closed">Fermé</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <div className="mt-1">
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${CONTACT_STATUS_BADGES[status]}`}>
                {CONTACT_STATUS_LABELS[status]}
              </span>
            </div>
          )}
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">Notes internes admin</Label>
          {isEditing ? (
            <Textarea
              rows={6}
              value={notes}
              onChange={(event) => onNotesChange(event.target.value)}
              placeholder="Ajouter des notes privées sur le traitement..."
              className="mt-1 text-xs"
            />
          ) : (
            <div className="mt-1 whitespace-pre-wrap rounded-xl border bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
              {notes || "Aucune note enregistrée."}
            </div>
          )}
        </div>
        {isEditing && (
          <div className="flex gap-2 pt-2">
            <Button size="sm" className="flex-1" onClick={onSave} disabled={isPending}>
              {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Save className="mr-1 h-4 w-4" /> Enregistrer</>}
            </Button>
            <Button size="sm" variant="outline" className="flex-1" onClick={onCancel}>
              <X className="mr-1 h-4 w-4" /> Annuler
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
