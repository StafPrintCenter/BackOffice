import type { AdminAnnouncementPayload, APIAdminAnnouncement, EditForm } from "@/data/announcements";

export function toAnnouncementEditForm(announcement: APIAdminAnnouncement): EditForm {
  return {
    type: announcement.type,
    position: announcement.position,
    style: announcement.style ?? undefined,
    title: announcement.title,
    message: announcement.message,
    icon: announcement.icon ?? "",
    isClosable: announcement.isClosable,
    priority: String(announcement.priority ?? ""),
    isEnabled: announcement.isEnabled,
    publishedAt: announcement.publishedAt ? announcement.publishedAt.slice(0, 16) : "",
    expiresAt: announcement.expiresAt ? announcement.expiresAt.slice(0, 16) : "",
    targetPages: Array.isArray(announcement.targetPages) ? [...announcement.targetPages] : [],
    actionLabel: announcement.action?.label ?? "",
    actionType: announcement.action?.type ?? "link",
    actionUrl: announcement.action?.url ?? "",
    actionTarget: announcement.action?.target ?? "_self",
  };
}

export function toAnnouncementPayload(form: EditForm): AdminAnnouncementPayload {
  const targetPages = form.targetPages.map((page) => page.trim()).filter(Boolean);
  const action = form.actionLabel.trim()
    ? {
      label: form.actionLabel.trim(),
      type: form.actionType,
      url: form.actionUrl.trim() || undefined,
      target: form.actionTarget,
    }
    : undefined;

  return {
    type: form.type,
    position: form.position,
    style: form.style,
    title: form.title,
    message: form.message,
    icon: form.icon || undefined,
    action: action ? JSON.stringify(action) : undefined,
    is_closable: form.isClosable,
    priority: form.priority === "" ? undefined : Number(form.priority),
    is_enabled: form.isEnabled,
    published_at: form.publishedAt ? new Date(form.publishedAt).toISOString() : undefined,
    expires_at: form.expiresAt ? new Date(form.expiresAt).toISOString() : undefined,
    target_pages: targetPages.length > 0 ? targetPages : undefined,
  };
}
