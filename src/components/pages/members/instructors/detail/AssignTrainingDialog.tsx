import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { APIAdminTrainingListItem } from "@/data/trainings";

interface AssignTrainingDialogProps {
  open: boolean;
  trainings: APIAdminTrainingListItem[];
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (trainingId: string) => void;
}

export function InstructorAssignTrainingDialog({
  open,
  trainings,
  isPending,
  onOpenChange,
  onSubmit,
}: AssignTrainingDialogProps) {
  const [trainingId, setTrainingId] = useState("");

  useEffect(() => {
    if (open) {
      setTrainingId("");
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Assigner une formation</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <div>
            <Label htmlFor="instructor-training">Formation</Label>
            <Select value={trainingId} onValueChange={setTrainingId}>
              <SelectTrigger id="instructor-training">
                <SelectValue placeholder="Choisir une formation" />
              </SelectTrigger>
              <SelectContent>
                {trainings.map((training) => (
                  <SelectItem key={training.id} value={training.id}>
                    {training.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <p className="text-xs text-muted-foreground">
            Le rôle est attribué automatiquement : le premier formateur assigné est principal, les
            suivants sont assistants.
          </p>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={() => onSubmit(trainingId)} disabled={!trainingId || isPending}>
            Assigner
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
