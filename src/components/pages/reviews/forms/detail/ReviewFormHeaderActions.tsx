import {
  ArrowLeft,
  Ban,
  CheckCircle,
  Copy,
  ListChecks,
  Pencil,
  Rocket,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReviewFormHeaderActions({
  isEditing,
  isDraft,
  isPublished,
  isDisabled,
  allOpen,
  isUpdatePending,
  isPublishPending,
  isDisablePending,
  isDuplicatePending,
  onBack,
  onToggleAll,
  onEdit,
  onCancel,
  onSave,
  onPublish,
  onDisable,
  onDuplicate,
  onDelete,
}: {
  isEditing: boolean;
  isDraft: boolean;
  isPublished: boolean;
  isDisabled: boolean;
  allOpen: boolean;
  isUpdatePending: boolean;
  isPublishPending: boolean;
  isDisablePending: boolean;
  isDuplicatePending: boolean;
  onBack: () => void;
  onToggleAll: () => void;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onPublish: () => void;
  onDisable: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <Button variant="outline" size="sm" onClick={onBack}><ArrowLeft className="mr-1 h-4 w-4" /> Retour</Button>
      <div className="flex flex-wrap gap-2">
        {isEditing ? (
          <>
            <Button variant="outline" size="sm" onClick={onCancel}><X className="mr-1 h-4 w-4" /> Annuler</Button>
            <Button size="sm" onClick={onSave} disabled={isUpdatePending}><Save className="mr-1 h-4 w-4" /> Enregistrer</Button>
          </>
        ) : (
          <>
            <Button variant="ghost" size="sm" onClick={onToggleAll}>
              <ListChecks className="mr-1 h-4 w-4" /> {allOpen ? "Tout replier" : "Tout déplier"}
            </Button>
            <Button variant="outline" size="sm" onClick={onEdit}><Pencil className="mr-1 h-4 w-4" /> Modifier</Button>
            {isDraft && <Button size="sm" onClick={onPublish} disabled={isPublishPending}><Rocket className="mr-1 h-4 w-4" /> Publier</Button>}
            {isPublished && <Button variant="outline" size="sm" onClick={onDisable} disabled={isDisablePending}><Ban className="mr-1 h-4 w-4" /> Désactiver</Button>}
            {isDisabled && <Button size="sm" onClick={onPublish} disabled={isPublishPending}><CheckCircle className="mr-1 h-4 w-4" /> Activer</Button>}
            <Button variant="outline" size="sm" onClick={onDuplicate} disabled={isDuplicatePending}><Copy className="mr-1 h-4 w-4" /> Dupliquer</Button>
            <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={onDelete}><Trash2 className="mr-1 h-4 w-4" /> Supprimer</Button>
          </>
        )}
      </div>
    </div>
  );
}
