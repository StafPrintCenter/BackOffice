import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddPaymentDialog } from "@/components/pages/trainings/payments/AddDialog";
import { PaymentSummaryCard } from "@/components/pages/trainings/payments/PaymentSummaryCard";
import { PaymentBalanceCard } from "@/components/pages/trainings/payments/BalanceCard";
import { PaymentHistoryCard } from "@/components/pages/trainings/payments/HistoryCard";
import { PaymentDetailSidebar } from "@/components/pages/trainings/payments/DetailSidebar";
import { useTrainingPaymentDetail } from "@/stores/useTrainingPaymentsStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/trainings/payments/$id")({
  head: () => ({ meta: [{ title: `Paiement | ${SITE.name}` }, { name: "robots", content: "noindex" }] }),
  component: PaymentDetail,
});

function PaymentDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { detail, isLoading } = useTrainingPaymentDetail(id);

  const back = (
    <Button variant="outline" size="sm" onClick={() => navigate({ to: "/trainings/payments" })}>
      <ArrowLeft className="mr-1 h-4 w-4" /> Retour
    </Button>
  );

  if (isLoading) {
    return <div className="flex items-center justify-center py-24 text-muted-foreground"><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement…</div>;
  }

  if (!detail) {
    return <><div className="mb-6">{back}</div><p className="text-muted-foreground">Paiement introuvable.</p></>;
  }

  const { data: payment, enrollment, student, training, enrollmentPayments } = detail;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {back}
        <AddPaymentDialog enrollmentId={enrollment.id} context={`${student.name} - ${training.title}`} size="default" />
      </div>
      <div className="grid max-w-5xl gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <PaymentSummaryCard payment={payment} />
          <PaymentBalanceCard payment={payment} accessMinRatio={training.accessMinRatio} />
          <PaymentHistoryCard payments={enrollmentPayments} />
        </div>
        <PaymentDetailSidebar detail={detail} />
      </div>
    </>
  );
}
