import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHeader, DataTable } from "@/components/site";
import { GraduationCap, ClipboardClock, UserRoundPlus, Speech } from "lucide-react";
import {
  PaymentsFilters,
  type PaymentsFiltersValue,
} from "@/components/pages/trainings/payments/Filters";
import { PaymentsSummary } from "@/components/pages/trainings/payments/Summary";
import { trainingPaymentTableColumns } from "@/components/pages/trainings/payments/TableColumns";
import { APIPaymentListItem, PAYMENT_METHODS } from "@/data/trainingPayments";
import { useTrainingPaymentsList } from "@/stores/useTrainingPaymentsStore";
import { useAdminListFilters } from "@/lib/filters/list";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/trainings/payments/")({
  head: () => ({
    meta: [{ title: `Paiements | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: PaymentsPage,
});

const EMPTY: PaymentsFiltersValue = {
  query: "",
  method: "",
  from: "",
  to: "",
  enrollmentId: "",
  trainingId: "",
  studentId: "",
};

function PaymentsPage() {
  const navigate = useNavigate();
  const listFilters = useAdminListFilters("training-payments");
  const method = String(listFilters.values.method ?? "");
  const filters: PaymentsFiltersValue = {
    query: String(listFilters.values.query ?? ""),
    method: PAYMENT_METHODS.find((paymentMethod) => paymentMethod === method) ?? "",
    from: String(listFilters.values.from ?? ""),
    to: String(listFilters.values.to ?? ""),
    enrollmentId: String(listFilters.values.enrollmentId ?? ""),
    trainingId: String(listFilters.values.trainingId ?? ""),
    studentId: String(listFilters.values.studentId ?? ""),
  };
  const page = Number(listFilters.values.page ?? 1) || 1;

  const { payments, summary, meta, isLoading, isError } = useTrainingPaymentsList({
    ...filters,
    page,
    perPage: 12,
  });

  const updateFilters = (v: PaymentsFiltersValue) => listFilters.update(v);

  return (
    <>
      <PageHeader
        title="Paiements"
        description="Tous les paiements des formations."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/catalogs" })}>
              <GraduationCap className="h-4 w-4" /> Catalogue des formations
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/reviews" })}>
              <ClipboardClock className="h-4 w-4" /> Soumissions en attente
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/registrations" })}>
              <UserRoundPlus className="h-4 w-4" /> Inscriptions
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/sessions" })}>
              <Speech className="h-4 w-4" /> Sessions
            </Button>
          </div>
        }
      />

      {summary && <PaymentsSummary summary={summary} />}
      <PaymentsFilters
        value={filters}
        onChange={updateFilters}
        onReset={() => updateFilters(EMPTY)}
      />

      {isError ? (
        <div className="rounded-2xl border bg-card p-12 text-center text-destructive">
          Impossible de charger les paiements.
        </div>
      ) : (
        <DataTable<APIPaymentListItem>
          data={payments}
          isLoading={isLoading}
          searchKeys={["studentName", "studentEmail", "trainingTitle", "reference"]}
          showSearch={false}
          showFilters={false}
          onView={(r) => navigate({ to: "/trainings/payments/$id", params: { id: r.paymentId } })}
          columns={trainingPaymentTableColumns}
        />
      )}
    </>
  );
}
