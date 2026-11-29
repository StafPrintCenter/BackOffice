export function formatShortDate(dateString: string): string {
  if (!dateString) return "-";

  return new Date(dateString).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatDateTime(date: string) {
  const value = new Date(date);
  return `  ${value.toLocaleDateString("fr-FR")} à ${value.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}
