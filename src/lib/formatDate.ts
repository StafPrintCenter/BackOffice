export function formatShortDate(date: string): string {
  if (!date) return "-";

  return new Date(date).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatFullDate(date: string) {
  if (!date) return "-";

  return Number.isNaN(date.getTime())
    ? "Non renseigné"
    : date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
};

export function formatDateTime(date: string) {
  const value = new Date(date);
  return `${value.toLocaleDateString("fr-FR")} à ${value.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}
