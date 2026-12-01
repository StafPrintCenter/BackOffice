import { Pencil, Save, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { REPORT_STATUS_BADGES, REPORT_STATUS_LABELS, type ReportStatus } from "@/data/reports";

export function ReportStatusCard({
  status,
  isEditing,
  isPending,
  onEdit,
  onStatusChange,
  onSave,
  onCancel,
}: {
  status: ReportStatus;
  isEditing: boolean;
  isPending: boolean;
  onEdit: () => void;
  onStatusChange: (status: ReportStatus) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center justify-between border-b pb-3">
        <span className="font-display font-semibold">Suivi du signalement</span>
        {!isEditing && (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="mr-1 h-4 w-4" /> Modifier
          </Button>
        )}
      </div>
      <div>
        <Label className="text-xs text-muted-foreground">Statut actuel</Label>
        {isEditing ? (
          <Select value={status} onValueChange={(value) => onStatusChange(value as ReportStatus)}>
            <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Ouvert</SelectItem>
              <SelectItem value="in_review">En cours</SelectItem>
              <SelectItem value="resolved">Résolu</SelectItem>
              <SelectItem value="dismissed">Rejeté</SelectItem>
            </SelectContent>
          </Select>
        ) : (
          <div className="mt-1">
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REPORT_STATUS_BADGES[status]}`}>
              {REPORT_STATUS_LABELS[status]}
            </span>
          </div>
        )}
      </div>
      {isEditing && (
        <div className="flex gap-2 pt-2">
          <Button size="sm" className="flex-1" onClick={onSave} disabled={isPending}>
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Save className="mr-1 h-4 w-4" /> Enregistrer</>}
          </Button>
          <Button size="sm" variant="outline" className="flex-1" onClick={onCancel} disabled={isPending}>
            <X className="mr-1 h-4 w-4" /> Annuler
          </Button>
        </div>
      )}
    </section>
  );
}
