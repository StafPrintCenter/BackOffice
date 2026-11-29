import { Link } from "@tanstack/react-router";
import { PaymentMethodBadge } from "@/components/pages/trainings/payments/MethodBadge";
import { formatPaymentDate, type APIPaymentDetailResponse } from "@/data/trainingPayments";
import { formatFcfa } from "@/data/trainingEnrollments";

type EnrollmentPayment = APIPaymentDetailResponse["enrollmentPayments"][number];

export function PaymentHistoryCard({ payments }: { payments: EnrollmentPayment[] }) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="mb-4 font-display font-semibold">Historique des paiements de l'inscription</h2>
      <ol className="space-y-2">
        {payments.map((payment) => (
          <li key={payment.paymentId}>
            <Link to="/trainings/payments/$id" params={{ id: payment.paymentId }} className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-sm transition hover:bg-muted/50 ${payment.isCurrent ? "border-primary bg-primary/5" : ""}`}>
              <div>
                <div className="flex items-center gap-2">
                  <b>{formatFcfa(payment.amount)}</b><PaymentMethodBadge method={payment.method} />
                  {payment.isCurrent && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">Actuel</span>}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">{formatPaymentDate(payment.paidAt)}{payment.reference && ` · ${payment.reference}`}</div>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                <div>Cumul : <b className="text-foreground">{formatFcfa(payment.cumulativePaid)}</b></div>
                <div>Reste : {formatFcfa(payment.remainingAfter)}</div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
