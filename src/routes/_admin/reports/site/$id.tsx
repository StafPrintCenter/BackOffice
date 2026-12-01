import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getApiErrorMessage } from "@/lib/api/error";
import { ReportStatusCard } from "@/components/pages/reports/shared";
import {
  ReportContentCard,
  ReportHeaderCard,
  ResolutionInfoCard,
} from "@/components/pages/reports/site/detail";
import { type ReportStatus } from "@/data/reports";
import { SITE } from "@/data/site";
import { useAdminReportDetail, useUpdateAdminReportStatus } from "@/stores/useReportsStore";

export const Route = createFileRoute("/_admin/reports/site/$id")({
  head: () => ({
    meta: [
      { title: `Signalements | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReportDetail,
});

function ReportDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: report, isLoading } = useAdminReportDetail(id);
  const updateStatus = useUpdateAdminReportStatus();
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState<ReportStatus>("pending");

  useEffect(() => {
    if (report) setStatus(report.status);
  }, [report]);

  const handleCancel = () => {
    if (report) setStatus(report.status);
    setIsEditing(false);
  };

  const handleSave = () => {
    updateStatus.mutate(
      { id, payload: { status } },
      {
        onSuccess: () => {
          toast.success("Statut mis à jour");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };

  return (
    <>
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/reports/site" })}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Retour
        </Button>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
        </div>
      ) : !report ? (
        <p className="text-muted-foreground">Signalement introuvable.</p>
      ) : (
        <div className="max-w-5xl space-y-6">
          <ReportHeaderCard report={report} />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <ReportContentCard report={report} />
              <ResolutionInfoCard resolvedBy={report.resolvedBy} resolvedAt={report.resolvedAt} />
            </div>
            <ReportStatusCard
              status={status}
              isEditing={isEditing}
              isPending={updateStatus.isPending}
              onEdit={() => setIsEditing(true)}
              onStatusChange={setStatus}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}
    </>
  );
}
