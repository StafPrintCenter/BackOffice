import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { ContentReviewDecision, ContentReviewableType } from "@/data/contentReviews";

export interface ReviewTarget {
  type: ContentReviewableType;
  id: string;
  title: string;
}

interface ReviewDecisionDialogProps {
  open: boolean;
  target?: ReviewTarget;
  decision?: ContentReviewDecision;
  comment: string;
  isPending: boolean;
  onCommentChange: (comment: string) => void;
  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
}

export function ReviewDecisionDialog({
  open,
  target,
  decision,
  comment,
  isPending,
  onCommentChange,
  onOpenChange,
  onSubmit,
}: ReviewDecisionDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {decision === "approved" ? "Approuver" : "Rejeter"} "{target?.title}"
          </DialogTitle>
          <DialogDescription>
            {decision === "approved"
              ? "Ce contenu sera marqué comme publié et disponible."
              : "Ce contenu sera rejeté ; l'auteur pourra le corriger et le resoumettre."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Commentaire (optionnel)</Label>
            <Textarea
              rows={3}
              value={comment}
              onChange={(event) => onCommentChange(event.target.value)}
              placeholder="Précisez votre décision..."
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button
            variant={decision === "rejected" ? "destructive" : "default"}
            onClick={onSubmit}
            disabled={isPending}
          >
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Confirmer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
