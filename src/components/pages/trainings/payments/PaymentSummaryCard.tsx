import { PaymentMethodBadge } from "@/components/pages/trainings/payments/MethodBadge";
import { PaymentDetailRow } from "@/components/pages/trainings/payments/DetailRow";
import { formatPaymentDate, type APIPaymentDetailResponse } from "@/data/trainingPayments";
import { formatFcfa } from "@/data/trainingEnrollments";

type Payment = APIPaymentDetailResponse["data"];

export function PaymentSummaryCard({ payment }: { payment: Payment }) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="text-xs uppercase tracking-wider text-muted-foreground">Paiement</p><h1 className="font-display text-3xl font-bold">{formatFcfa(payment.amount)}</h1></div>
        <PaymentMethodBadge method={payment.method} />
      </div>
      <div className="mt-4">
        <PaymentDetailRow label="Référence" value={payment.reference || "-"} />
        <PaymentDetailRow label="Payé le" value={formatPaymentDate(payment.paidAt)} />
        <PaymentDetailRow label="Enregistré le" value={formatPaymentDate(payment.createdAt)} />
        <PaymentDetailRow label="Enregistré par" value={payment.recordedBy?.name ?? "-"} />
      </div>
    </div>
  );
}
