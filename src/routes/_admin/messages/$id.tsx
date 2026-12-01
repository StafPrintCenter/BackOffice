import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getApiErrorMessage } from "@/lib/api/error";
import {
  ContactManagementCard,
  HandledInfoCard,
  MessageContentCard,
  MessageHeaderCard,
} from "@/components/pages/messages/detail";
import { type ContactStatus } from "@/data/contact";
import { SITE } from "@/data/site";
import { useAdminContactDetail, useUpdateAdminContactStatus } from "@/stores/useContactsStore";

export const Route = createFileRoute("/_admin/messages/$id")({
  head: () => ({
    meta: [
      { title: `Messages | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MessageDetail,
});

function MessageDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: message, isLoading } = useAdminContactDetail(id);
  const updateStatus = useUpdateAdminContactStatus();
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState<ContactStatus>("new");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (message) {
      setStatus(message.status);
      setNotes(message.adminNotes ?? "");
    }
  }, [message]);

  const handleCancel = () => {
    if (message) {
      setStatus(message.status);
      setNotes(message.adminNotes ?? "");
    }
    setIsEditing(false);
  };

  const handleSave = () => {
    updateStatus.mutate(
      { id, payload: { status, admin_notes: notes } },
      {
        onSuccess: () => {
          toast.success("Statut et notes mis à jour");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/messages" })}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Retour
        </Button>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
        </div>
      ) : !message ? (
        <p className="text-muted-foreground">Message introuvable.</p>
      ) : (
        <div className="max-w-5xl space-y-6">
          <MessageHeaderCard message={message} />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <MessageContentCard message={message} />
              <HandledInfoCard message={message} />
            </div>
            <ContactManagementCard
              isEditing={isEditing}
              isPending={updateStatus.isPending}
              status={status}
              notes={notes}
              onEdit={() => setIsEditing(true)}
              onSave={handleSave}
              onCancel={handleCancel}
              onStatusChange={setStatus}
              onNotesChange={setNotes}
            />
          </div>
        </div>
      )}
    </>
  );
}
