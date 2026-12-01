import { ArrowLeft, Ban, CalendarClock, Pencil, Send, Trash2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CampaignDetailHeader({
  isEditing,
  isSent,
  isScheduled,
  isPending,
  isCancelSchedulePending,
  isSendPending,
  onBack,
  onEdit,
  onCancel,
  onSave,
  onSchedule,
  onCancelSchedule,
  onSend,
  onDelete,
}: {
  isEditing: boolean;
  isSent: boolean;
  isScheduled: boolean;
  isPending: boolean;
  isCancelSchedulePending: boolean;
  isSendPending: boolean;
  onBack: () => void;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onSchedule: () => void;
  onCancelSchedule: () => void;
  onSend: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <Button variant="outline" size="sm" onClick={onBack}>
        <ArrowLeft className="mr-1 h-4 w-4" /> Retour
      </Button>
      <div className="flex flex-wrap gap-2">
        {isEditing ? (
          <>
            <Button variant="outline" size="sm" onClick={onCancel}><X className="mr-1 h-4 w-4" /> Annuler</Button>
            <Button size="sm" onClick={onSave} disabled={isPending}><Save className="mr-1 h-4 w-4" /> Enregistrer</Button>
          </>
        ) : (
          <>
            {!isSent && (
              <Button variant="outline" size="sm" onClick={onEdit}><Pencil className="mr-1 h-4 w-4" /> Modifier</Button>
            )}
            {!isSent && !isScheduled && (
              <Button variant="outline" size="sm" onClick={onSchedule}><CalendarClock className="mr-1 h-4 w-4" /> Programmer</Button>
            )}
            {isScheduled && (
              <Button variant="outline" size="sm" onClick={onCancelSchedule} disabled={isCancelSchedulePending}>
                <Ban className="mr-1 h-4 w-4" /> Annuler la programmation
              </Button>
            )}
            {!isSent && (
              <Button size="sm" onClick={onSend} disabled={isSendPending}><Send className="mr-1 h-4 w-4" /> Envoyer maintenant</Button>
            )}
            {!isSent && (
              <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={onDelete}>
                <Trash2 className="mr-1 h-4 w-4" /> Supprimer
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
