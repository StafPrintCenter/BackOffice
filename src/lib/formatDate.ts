export function formatShortDate(dateString: string): string {
  if (!dateString) return "-";

  return new Date(dateString).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
