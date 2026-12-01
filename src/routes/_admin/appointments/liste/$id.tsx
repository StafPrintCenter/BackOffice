import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  useAdminAppointmentDetail,
  useAdminAppointmentCalendar,
  useUpdateAdminAppointmentStatus,
  fetchAdminAppointmentById,
} from "@/stores/useAppointmentsStore";
import { type AppointmentStatus } from "@/data/appointments";
import { SITE } from "@/data/site";
import {
  AppointmentDetailHeader,
  AppointmentDetailContent,
  AppointmentHandlingInfo,
  AppointmentSidebar,
  getAvailableReplacementDates,
  getAvailableReplacementTimes,
  getMaximumReplacementDate,
  getMinimumReplacementAt,
  toDateInputValue,
} from "@/components/pages/appointments/detail";

export const Route = createFileRoute("/_admin/appointments/liste/$id")({
  loader: async ({ params }) => {
    const item = await fetchAdminAppointmentById(params.id);
    return { item };
  },
  head: ({ loaderData }) => {
    const headTitle = loaderData?.item?.subject;
    return {
      meta: [
        {
          title: headTitle
            ? `Rendez-vous : ${headTitle} | ${SITE.name}`
            : `Détail rendez-vous | ${SITE.name}`,
        },
        { name: "robots", content: "noindex" },
      ],
    }
  },
  component: AppointmentDetail,
});

function AppointmentDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: a, isLoading } = useAdminAppointmentDetail(id);
  const updateStatus = useUpdateAdminAppointmentStatus();

  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState<AppointmentStatus>("pending");
  const [notes, setNotes] = useState("");
  const [replacementDate, setReplacementDate] = useState("");
  const [replacementTime, setReplacementTime] = useState("");
  const replacementRequired = Boolean(
    a && status === "confirmed" && new Date(a.scheduledAt).getTime() < Date.now()
  );
  const minimumReplacementAt = getMinimumReplacementAt();
  const minimumReplacementDate = toDateInputValue(minimumReplacementAt);
  const maximumReplacementDate = getMaximumReplacementDate();
  const {
    calendar: replacementCalendar,
    isLoading: isLoadingReplacementTimes,
    isError: replacementTimesError,
  } = useAdminAppointmentCalendar(
    replacementRequired ? minimumReplacementDate : undefined,
    replacementRequired ? maximumReplacementDate : undefined
  );
  const availableReplacementDates = getAvailableReplacementDates(replacementCalendar, minimumReplacementAt);
  const availableReplacementTimes = getAvailableReplacementTimes(replacementCalendar, replacementDate, minimumReplacementAt);

  useEffect(() => {
    if (a) {
      setStatus(a.status);
      setNotes(a.adminNotes ?? "");
      setReplacementDate("");
      setReplacementTime("");
    }
  }, [a]);

  const handleCancel = () => {
    if (a) {
      setStatus(a.status);
      setNotes(a.adminNotes ?? "");
      setReplacementDate("");
      setReplacementTime("");
    }
    setIsEditing(false);
  };

  const handleSave = () => {
    if (replacementRequired && (!replacementDate || !replacementTime)) {
      toast.error("Choisissez une nouvelle date et une nouvelle heure pour confirmer ce rendez-vous.");
      return;
    }
    if (
      replacementRequired &&
      new Date(`${replacementDate}T${replacementTime}:00`).getTime() < getMinimumReplacementAt().getTime()
    ) {
      toast.error("La nouvelle date et l'heure doivent être situées au moins 48 heures dans le futur.");
      return;
    }
    if (replacementRequired && !availableReplacementTimes.includes(replacementTime)) {
      toast.error("Choisissez un créneau disponible parmi les propositions.");
      return;
    }
    if (replacementRequired && !availableReplacementDates.some((date) => date.value === replacementDate)) {
      toast.error("Choisissez une date disponible, hors dimanche.");
      return;
    }

    updateStatus.mutate(
      {
        id,
        payload: {
          status,
          admin_notes: notes,
          ...(replacementRequired ? { date: replacementDate, time: replacementTime } : {}),
        },
      },
      {
        onSuccess: () => {
          toast.success("Statut et notes mis à jour");
          setIsEditing(false);
        },
        onError: (error) =>
          toast.error(error instanceof Error ? error.message : "Erreur lors de la mise à jour"),
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement...
      </div>
    );
  }

  if (!a) {
    return <p className="text-muted-foreground">Rendez-vous introuvable.</p>;
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/appointments/liste" })}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Retour
        </Button>
      </div>

      <div className="max-w-5xl space-y-6">
        <AppointmentDetailHeader appointment={a} />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <AppointmentDetailContent appointment={a} />
            <AppointmentHandlingInfo handledBy={a.handledBy} handledAt={a.handledAt} />
          </div>

          <AppointmentSidebar
            currentStatus={a.status}
            adminNotes={a.adminNotes}
            isEditing={isEditing}
            status={status}
            notes={notes}
            replacementRequired={replacementRequired}
            replacementDate={replacementDate}
            replacementTime={replacementTime}
            availableReplacementDates={availableReplacementDates}
            isLoadingReplacementDates={isLoadingReplacementTimes}
            replacementDatesError={replacementTimesError}
            availableReplacementTimes={availableReplacementTimes}
            isLoadingReplacementTimes={isLoadingReplacementTimes}
            replacementTimesError={replacementTimesError}
            isPending={updateStatus.isPending}
            onEditToggle={setIsEditing}
            onStatusChange={setStatus}
            onNotesChange={setNotes}
            onReplacementDateChange={(date) => {
              setReplacementDate(date);
              setReplacementTime("");
            }}
            onReplacementTimeChange={setReplacementTime}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </>
  );
}
