import type { APIAdminAnnouncement } from "@/data/announcements";

export function AnnouncementStatusBadge({ announcement }: { announcement: APIAdminAnnouncement }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
        announcement.isActive
          ? "bg-emerald-500/10 text-emerald-600"
          : "bg-muted text-muted-foreground"
      }`}
    >
      {announcement.isActive ? "Active" : "Inactive"}
    </span>
  );
}