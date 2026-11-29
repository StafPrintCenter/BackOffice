import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrainingRegistrationDetailHeaderProps {
  hasRegistration: boolean;
  isEditing: boolean;
  onBack: () => void;
  onStartEdit: () => void;
  onDelete: () => void;
}

export function TrainingRegistrationDetailHeader({
  hasRegistration,
  isEditing,
  onBack,
  onStartEdit,
  onDelete,
}: TrainingRegistrationDetailHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground hover:text-foreground"
        onClick={onBack}
      >
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Retour aux inscriptions
      </Button>
      {hasRegistration && (
        <div className="flex gap-2">
          {!isEditing && (
            <Button size="sm" onClick={onStartEdit}>
              <Pencil className="h-4 w-4 mr-1.5" /> Traiter la demande
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="border-destructive/30 text-destructive hover:bg-destructive/10"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4 mr-1.5" /> Supprimer
          </Button>
        </div>
      )}
    </div>
  );
}
