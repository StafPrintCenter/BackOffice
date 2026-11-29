import { PaymentMethodBadge } from "@/components/pages/trainings/payments/MethodBadge";
import { PaymentStatusBadge } from "@/components/pages/trainings/enrollments/Badges";
import type { APIPaymentListItem } from "@/data/trainingPayments";
import { formatFcfa } from "@/data/trainingEnrollments";
import { formatPaymentDate } from "@/data/trainingPayments";
import type { Column } from "@/components/site/DataTable";

export const trainingPaymentTableColumns: Column<APIPaymentListItem>[] = [
  {
    key: "paidAt",
    label: "Date",
    render: (payment) => (
      <span className="whitespace-nowrap text-xs text-muted-foreground">
        {formatPaymentDate(payment.paidAt)}
      </span>
    ),
  },
  {
    key: "studentName",
    label: "Apprenant",
    render: (payment) => (
      <div>
        <div className="font-medium">{payment.studentName}</div>
        <div className="text-xs text-muted-foreground">{payment.studentEmail}</div>
      </div>
    ),
  },
  {
    key: "trainingTitle",
    label: "Formation",
    render: (payment) => <span>{payment.trainingTitle}</span>,
  },
  {
    key: "amount",
    label: "Montant",
    render: (payment) => (
      <span className="whitespace-nowrap font-semibold">{formatFcfa(payment.amount)}</span>
    ),
  },
  {
    key: "method",
    label: "Moyen",
    render: (payment) => <PaymentMethodBadge method={payment.method} />,
  },
  {
    key: "paymentStatus",
    label: "Solde inscription",
    render: (payment) => (
      <div className="flex items-center gap-2">
        <PaymentStatusBadge status={payment.paymentStatus} />
        <span className="text-xs text-muted-foreground">
          reste {formatFcfa(payment.enrollmentRemaining)}
        </span>
      </div>
    ),
  },
];
