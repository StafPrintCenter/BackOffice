import { ClipboardClock, GraduationCap, Speech, UserRoundPlus, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site";

interface Props {
  onReviews: () => void;
  onRegistrations: () => void;
  onSessions: () => void;
  onPayments: () => void;
}

export function TrainingCatalogHeader({ onReviews, onRegistrations, onSessions, onPayments }: Props) {
  return (
    <PageHeader
      title="Formations"
      description="Programmes proposés au public."
      actions={
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={onReviews}><ClipboardClock className="h-4 w-4" /> Soumissions en attente</Button>
          <Button variant="outline" onClick={onRegistrations}><UserRoundPlus className="h-4 w-4" /> Inscriptions</Button>
          <Button variant="outline" onClick={onSessions}><Speech className="h-4 w-4" /> Sessions</Button>
          <Button variant="outline" onClick={onPayments}><Wallet className="h-4 w-4" /> Paiements</Button>
        </div>
      }
    />
  );
}
