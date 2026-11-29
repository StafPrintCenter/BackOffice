import { CheckCircle2 } from "lucide-react";
import { PaymentDetailRow } from "@/components/pages/trainings/payments/DetailRow";
import { formatFcfa } from "@/data/trainingEnrollments";
import type { APIPaymentDetailResponse } from "@/data/trainingPayments";

type Payment = APIPaymentDetailResponse["data"];

export function PaymentBalanceCard({ payment, accessMinRatio }: { payment: Payment; accessMinRatio: number }) {
  const thresholdPct = Math.round(accessMinRatio * 100);
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="mb-3 font-display font-semibold">Effet sur le solde</h2>
      <PaymentDetailRow label="Prix de la formation" value={formatFcfa(payment.balance.trainingPrice)} />
      <PaymentDetailRow label="Versé avant ce paiement" value={formatFcfa(payment.balance.paidBefore)} />
      <PaymentDetailRow label="Versé après" value={formatFcfa(payment.balance.paidAfter)} />
      <PaymentDetailRow label="Reste avant" value={formatFcfa(payment.balance.remainingBefore)} />
      <PaymentDetailRow label="Reste après" value={formatFcfa(payment.balance.remainingAfter)} />
      <PaymentDetailRow label={`Seuil de déblocage (${thresholdPct} %)`} value={formatFcfa(payment.balance.unlockThreshold)} />
      {payment.balance.unlockedByThisPayment && (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-600">
          <CheckCircle2 className="h-3.5 w-3.5" /> Ce paiement a débloqué l'accès au contenu.
        </p>
      )}
    </div>
  );
}
