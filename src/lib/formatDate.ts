export function formatShortDate(date?: string | null): string {
  if (!date) return "-";

  return new Date(date).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatFullDate(date?: string | null): string {
  if (!date) return "Non renseigné";

  const value = new Date(date);
  return Number.isNaN(value.getTime())
    ? "Non renseigné"
    : value.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
}

export function formatDateTime(date: string) {
  const value = new Date(date);
  return `${value.toLocaleDateString("fr-FR")} à ${value.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}
