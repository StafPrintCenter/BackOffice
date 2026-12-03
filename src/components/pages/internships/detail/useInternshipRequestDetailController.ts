import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import {
  type AdminInternshipRequestStatusPayload,
  type InternshipEditableField,
  type InternshipRequestManualStatus,
} from "@/data/internshipRequests";
import {
  useAcceptAdminInternshipRequest,
  useAdminInternshipRequestDetail,
  useRejectAdminInternshipRequest,
  useRequestInfoAdminInternshipRequest,
  useUpdateAdminInternshipRequestStatus,
} from "@/stores/useInternshipRequestsStore";
import { resolveStorageUrl } from "@/lib/api/file";

function isManualStatus(status?: string): status is InternshipRequestManualStatus {
  return status === "pending" || status === "under_review";
}

export function useInternshipRequestDetailController(id: string) {
  const { item: request, isLoading } = useAdminInternshipRequestDetail(id);
  const updateStatus = useUpdateAdminInternshipRequestStatus();
  const requestInfoMutation = useRequestInfoAdminInternshipRequest();
  const acceptMutation = useAcceptAdminInternshipRequest();
  const rejectMutation = useRejectAdminInternshipRequest();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminInternshipRequestStatusPayload | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");
  const [infoError, setInfoError] = useState("");
  const [infoEditableFields, setInfoEditableFields] = useState<InternshipEditableField[]>([]);
  const [previewFile, setPreviewFile] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    if (request && !form && isManualStatus(request.status)) {
      setForm({ status: request.status, admin_notes: request.adminNotes ?? "" });
    }
  }, [request, form]);

  const handleCancel = () => {
    if (request && isManualStatus(request.status)) {
      setForm({ status: request.status, admin_notes: request.adminNotes ?? "" });
    }
    setIsEditing(false);
  };

  const handleSave = () => {
    if (!form) return;
    updateStatus.mutate(
      { id, payload: form },
      {
        onSuccess: () => {
          toast.success("Demande mise à jour");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };

  const submitRequestInfo = () => {
    if (!infoMessage.trim()) {
      setInfoError("Le message est requis");
      return;
    }
    if (infoEditableFields.length === 0) {
      setInfoError("Sélectionnez au moins un champ à modifier");
      return;
    }
    setInfoError("");
    requestInfoMutation.mutate(
      {
        id,
        payload: { message: infoMessage.trim(), editable_fields: infoEditableFields },
      },
      {
        onSuccess: () => {
          toast.success("Demande d'informations envoyée");
          setInfoOpen(false);
          setInfoMessage("");
          setInfoEditableFields([]);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'envoi")),
      },
    );
  };

  const handleInfoOpenChange = (open: boolean) => {
    setInfoOpen(open);
    if (!open) {
      setInfoError("");
      setInfoEditableFields([]);
    }
  };

  const handleAccept = () =>
    acceptMutation.mutate(id, {
      onSuccess: () => toast.success("Demande acceptée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'acceptation")),
    });

  const handleReject = () =>
    rejectMutation.mutate(id, {
      onSuccess: () => toast.success("Demande rejetée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors du rejet")),
    });

  return {
    request,
    isLoading,
    isEditing,
    setIsEditing,
    form,
    setForm,
    infoOpen,
    setInfoOpen,
    infoMessage,
    setInfoMessage,
    infoError,
    infoEditableFields,
    setInfoEditableFields,
    previewFile,
    setPreviewFile,
    isFinalized: request?.status === "accepted" || request?.status === "rejected",
    cvUrl: resolveStorageUrl(request?.cvUrl),
    isUpdatingStatus: updateStatus.isPending,
    isRequestingInfo: requestInfoMutation.isPending,
    isAccepting: acceptMutation.isPending,
    isRejecting: rejectMutation.isPending,
    handleCancel,
    handleSave,
    handleInfoOpenChange,
    handleAccept,
    handleReject,
    submitRequestInfo,
  };
}
