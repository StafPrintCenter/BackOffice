import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TrainingDetailEditForm } from "@/components/pages/trainings/detail";
import type { APIAdminCategory } from "@/data/categories";
import type { AdminTrainingPayload } from "@/data/trainings";

interface TrainingCreateModalProps {
  open: boolean;
  isEditing: boolean;
  form: AdminTrainingPayload;
  themes: APIAdminCategory[];
  errors: Record<string, string>;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (form: AdminTrainingPayload) => void;
  onSubmit: () => void;
}

export function TrainingCreateModal({
  open,
  isEditing,
  form,
  themes,
  errors,
  isPending,
  onOpenChange,
  onChange,
  onSubmit,
}: TrainingCreateModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier la formation" : "Nouvelle formation"}</DialogTitle>
        </DialogHeader>
        {Object.keys(errors).length > 0 && (
          <ul className="list-disc space-y-1 rounded-lg border border-destructive/30 bg-destructive/5 px-5 py-3 text-xs text-destructive">
            {Object.entries(errors).map(([field, message]) => <li key={field}>{message}</li>)}
          </ul>
        )}
        <TrainingDetailEditForm form={form} setForm={onChange} themes={themes} className="space-y-4" />
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={onSubmit} disabled={isPending}>{isEditing ? "Enregistrer" : "Créer"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
