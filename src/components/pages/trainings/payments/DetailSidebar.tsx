import { Link } from "@tanstack/react-router";
import { CheckCircle2, Lock, Mail, Phone, User } from "lucide-react";
import { EnrollmentStatusBadge, PaymentStatusBadge } from "@/components/pages/trainings/enrollments/Badges";
import { ProgressBar } from "@/components/pages/trainings/enrollments/ProgressBar";
import { PaymentDetailRow } from "@/components/pages/trainings/payments/DetailRow";
import { formatEnrollmentDate, formatFcfa } from "@/data/trainingEnrollments";
import type { APIPaymentDetailResponse } from "@/data/trainingPayments";

type Detail = APIPaymentDetailResponse;

export function PaymentDetailSidebar({ detail }: { detail: Detail }) {
  const { enrollment, student, training } = detail;
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border bg-card p-5">
        <h2 className="mb-3 flex items-center gap-2 font-semibold"><User className="h-4 w-4" /> Apprenant</h2>
        <Link to="/members/students/$id" params={{ id: student.id }} className="font-medium text-primary hover:underline">{student.name}</Link>
        <div className="mt-2 space-y-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5"><Mail className="h-3 w-3" /> {student.email}</div>
          {student.phone && <div className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> {student.phone}</div>}
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-5">
        <h2 className="mb-3 font-semibold">Formation</h2>
        <Link to="/trainings/catalogs/$id" params={{ id: training.id }} className="font-medium text-primary hover:underline">{training.title}</Link>
        <div className="mt-1 text-xs text-muted-foreground">Prix : {formatFcfa(training.price)}</div>
      </div>
      <div className="space-y-3 rounded-2xl border bg-card p-5">
        <h2 className="font-semibold">Inscription</h2>
        <div className="flex flex-wrap gap-1.5"><EnrollmentStatusBadge status={enrollment.status} /><PaymentStatusBadge status={enrollment.paymentStatus} /></div>
        <ProgressBar value={enrollment.progress} />
        <PaymentDetailRow label="Versé" value={formatFcfa(enrollment.amountPaid)} />
        <PaymentDetailRow label="Reste" value={formatFcfa(enrollment.remaining)} />
        <PaymentDetailRow label="Accès au contenu" value={enrollment.accessUnlocked ? <span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" /> Débloqué</span> : <span className="inline-flex items-center gap-1 text-muted-foreground"><Lock className="h-3.5 w-3.5" /> Verrouillé</span>} />
        {enrollment.accessUnlockedAt && <PaymentDetailRow label="Débloqué le" value={formatEnrollmentDate(enrollment.accessUnlockedAt)} />}
        <PaymentDetailRow label="Inscrit le" value={formatEnrollmentDate(enrollment.enrolledAt)} />
        {enrollment.completedAt && <PaymentDetailRow label="Terminé le" value={formatEnrollmentDate(enrollment.completedAt)} />}
      </div>
    </div>
  );
}
