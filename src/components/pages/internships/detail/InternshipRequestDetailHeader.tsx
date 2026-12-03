import {
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Mail,
  MessageCircleQuestion,
  Phone,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getInternshipRequestStatusBadge,
  INTERNSHIP_REQUEST_STATUS_LABELS,
  type APIAdminInternshipRequest,
} from "@/data/internshipRequests";

export function InternshipRequestDetailHeader({
  request,
  isAccepting,
  isRejecting,
  onBack,
  onRequestInfo,
  onAccept,
  onReject,
}: {
  request: APIAdminInternshipRequest | null | undefined;
  isAccepting: boolean;
  isRejecting: boolean;
  onBack: () => void;
  onRequestInfo: () => void;
  onAccept: () => void;
  onReject: () => void;
}) {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour
        </Button>
        {request && request.status !== "accepted" && request.status !== "rejected" && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onRequestInfo}>
              <MessageCircleQuestion className="mr-1 h-4 w-4" />
              Demander des infos
            </Button>
            <Button size="sm" onClick={onAccept} disabled={isAccepting}>
              <CheckCircle2 className="mr-1 h-4 w-4" />
              Accepter
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-destructive/30 text-destructive hover:bg-destructive/10"
              onClick={onReject}
              disabled={isRejecting}
            >
              <XCircle className="mr-1 h-4 w-4" />
              Rejeter
            </Button>
          </div>
        )}
      </div>

      {request && (
        <section className="mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
          <div>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getInternshipRequestStatusBadge(request.status)}`}
            >
              {INTERNSHIP_REQUEST_STATUS_LABELS[request.status]}
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold">
              {request.firstName} {request.lastName}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={`mailto:${request.email}`}
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {request.email}
              </a>
              <a
                href={`tel:${request.phone}`}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5" />
                {request.phone}
              </a>
              {request.institution && (
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <GraduationCap className="h-3.5 w-3.5" />
                  {request.institution}
                </span>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
