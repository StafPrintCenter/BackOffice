import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Flag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReportDetail } from "@/stores/useCommunityAdminStore";
import { ResolveReportDialog } from "./ResolveReportDialog";
import { ReportDetailContent } from "./ReportDetailContent";
import { ReportDetailHeader } from "./ReportDetailHeader";
import { ReportDetailSidebar } from "./ReportDetailSidebar";

export function ReportDetailPage({ reportId }: { reportId: string }) {
  const { report, isLoading, isError } = useReportDetail(reportId);
  const [resolveOpen, setResolveOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted-foreground">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
        <p className="text-sm">Chargement du signalement…</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Button asChild variant="ghost" size="sm" className="-ml-3 text-muted-foreground">
          <Link to="/community/reports">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Retour aux signalements
          </Link>
        </Button>
        <div className="rounded-2xl border bg-card px-6 py-14 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Flag className="h-5 w-5" />
          </div>
          <h1 className="font-display text-lg font-semibold">
            {isError ? "Impossible de charger ce signalement" : "Signalement introuvable"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isError
              ? "Une erreur est survenue pendant le chargement. Réessayez depuis la liste."
              : "Ce signalement n’existe pas ou n’est plus disponible."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="-ml-3 text-muted-foreground">
          <Link to="/community/reports">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Retour aux signalements
          </Link>
        </Button>
      </div>

      <ReportDetailHeader report={report} onResolve={() => setResolveOpen(true)} />

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <ReportDetailContent report={report} />
        <ReportDetailSidebar report={report} />
      </div>

      {report.status === "pending" && (
        <ResolveReportDialog report={report} open={resolveOpen} onOpenChange={setResolveOpen} />
      )}
    </div>
  );
}
