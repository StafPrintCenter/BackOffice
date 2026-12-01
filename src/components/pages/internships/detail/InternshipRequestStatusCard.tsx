import { Loader2, Pencil, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type {
  AdminInternshipRequestStatusPayload,
  APIAdminInternshipRequest,
  InternshipRequestManualStatus,
} from "@/data/internshipRequests";
import {
  getInternshipRequestStatusBadge,
  INTERNSHIP_REQUEST_STATUS_LABELS,
} from "@/data/internshipRequests";

export function InternshipRequestStatusCard({
  request,
  form,
  isEditing,
  isFinalized,
  isPending,
  onEdit,
  onChange,
  onSave,
  onCancel,
}: {
  request: APIAdminInternshipRequest;
  form: AdminInternshipRequestStatusPayload | null;
  isEditing: boolean;
  isFinalized: boolean;
  isPending: boolean;
  onEdit: () => void;
  onChange: (form: AdminInternshipRequestStatusPayload) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const isManualStatus = request.status === "pending" || request.status === "under_review";
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center justify-between border-b pb-3">
        <span className="font-display font-semibold">Suivi de la demande</span>
        {!isEditing && !isFinalized && isManualStatus && (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="mr-1 h-4 w-4" />
            Modifier
          </Button>
        )}
      </div>
      {!isManualStatus ? (
        <p className="text-xs text-muted-foreground">
          {request.status === "additional_info_requested"
            ? "En attente des informations complémentaires demandées au candidat."
            : `Cette demande a été ${request.status === "accepted" ? "acceptée" : "rejetée"} et ne peut plus être modifiée manuellement.`}
        </p>
      ) : (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Statut actuel</Label>
            {isEditing && form ? (
              <Select
                value={form.status}
                onValueChange={(value) =>
                  onChange({ ...form, status: value as InternshipRequestManualStatus })
                }
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">En attente</SelectItem>
                  <SelectItem value="under_review">En cours d'examen</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <div className="mt-1">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getInternshipRequestStatusBadge(request.status)}`}
                >
                  {INTERNSHIP_REQUEST_STATUS_LABELS[request.status]}
                </span>
              </div>
            )}
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Notes internes admin</Label>
            {isEditing && form ? (
              <Textarea
                rows={6}
                value={form.admin_notes ?? ""}
                onChange={(event) => onChange({ ...form, admin_notes: event.target.value })}
                placeholder="Ajouter des notes privées sur le traitement..."
                className="mt-1 text-xs"
              />
            ) : (
              <div className="mt-1 whitespace-pre-wrap rounded-xl border bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
                {request.adminNotes || "Aucune note enregistrée."}
              </div>
            )}
          </div>
          {isEditing && (
            <div className="flex gap-2 pt-2">
              <Button size="sm" className="flex-1" onClick={onSave} disabled={isPending}>
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Save className="mr-1 h-4 w-4" />
                    Enregistrer
                  </>
                )}
              </Button>
              <Button size="sm" variant="outline" className="flex-1" onClick={onCancel}>
                <X className="mr-1 h-4 w-4" />
                Annuler
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
