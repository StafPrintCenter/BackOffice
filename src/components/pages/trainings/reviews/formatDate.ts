export function formatReviewDate(dateString: string): string {
  return new Date(dateString).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
