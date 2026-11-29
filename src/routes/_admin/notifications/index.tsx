import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ConfirmDelete } from "@/components/site";
import { NOTIFICATION_CATEGORIES, type NotificationCategory } from "@/data/notifications";
import {
  useMarkAllAsRead,
  useNotificationsList,
  useBulkDeleteNotifications,
} from "@/stores/useNotificationsStore";
import { DeleteAllDialog } from "@/components/pages/notifications/shared";
import {
  NotificationsHeader,
  NotificationsFilterBar,
  NotificationsList,
} from "@/components/pages/notifications/home";
import { SITE } from "@/data/site";
import {
  getAdminListBoolean,
  getAdminListPage,
  getAdminListString,
  useAdminListFilters,
} from "@/lib/admin/list-filters";

export const Route = createFileRoute("/_admin/notifications/")({
  head: () => ({
    meta: [
      { title: `${SITE.tool} - Notifications | ${SITE.name}` },
      {
        name: "description",
        content:
          "Consultez les notifications liées à vos formations, vos activités et vos travaux.",
      },
    ],
  }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const navigate = useNavigate();
  const listFilters = useAdminListFilters("notifications");
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "perPage", 20);
  const categoryValue = getAdminListString(listFilters.values, "category");
  const category: NotificationCategory | "all" =
    NOTIFICATION_CATEGORIES.find((value) => value === categoryValue) ?? "all";
  const unreadOnly = getAdminListBoolean(listFilters.values, "unreadOnly");

  const { items, meta, isLoading } = useNotificationsList({
    page,
    perPage,
    category: category === "all" ? undefined : category,
    unreadOnly,
  });
  const markAll = useMarkAllAsRead();

  const filtered = useMemo(
    () =>
      items.filter(
        (n) => (category === "all" || n.category === category) && (!unreadOnly || !n.isRead),
      ),
    [items, category, unreadOnly],
  );

  const unread = meta?.unreadTotal ?? 0;

  const [selected, setSelected] = useState<string[]>([]);
  const [confirmSelected, setConfirmSelected] = useState(false);
  const [deleteAllOpen, setDeleteAllOpen] = useState(false);
  const bulk = useBulkDeleteNotifications();

  const toggleSelect = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const allVisibleSelected = filtered.length > 0 && filtered.every((n) => selected.includes(n.id));
  const toggleAllVisible = () => setSelected(allVisibleSelected ? [] : filtered.map((n) => n.id));

  return (
    <div className="mx-auto max-w-4xl pb-16 space-y-6 px-4 sm:px-0">
      <NotificationsHeader
        total={meta?.total ?? 0}
        unread={unread}
        onMarkAll={() =>
          markAll.mutate(undefined, {
            onSuccess: (m) => toast.success(m),
            onError: (e) => toast.error(e.message),
          })
        }
        isMarkAllPending={markAll.isPending}
        onDeleteAllClick={() => setDeleteAllOpen(true)}
      />

      <NotificationsFilterBar
        category={category}
        setCategory={(next) => listFilters.update({ category: next === "all" ? undefined : next })}
        unreadOnly={unreadOnly}
        setUnreadOnly={(value) => listFilters.update({ unreadOnly: value ? true : undefined })}
        allVisibleSelected={allVisibleSelected}
        toggleAllVisible={toggleAllVisible}
        hasFilteredItems={filtered.length > 0}
        selectedCount={selected.length}
        onDeleteSelected={() => setConfirmSelected(true)}
      />

      <NotificationsList
        isLoading={isLoading}
        filtered={filtered}
        selected={selected}
        toggleSelect={toggleSelect}
        onItemClick={(id) => navigate({ to: "/notifications/$id", params: { id } })}
        meta={meta}
        page={page}
        setPage={(nextPage) =>
          listFilters.update({
            page: typeof nextPage === "function" ? nextPage(page) : nextPage,
          })
        }
      />

      <ConfirmDelete
        open={confirmSelected}
        onOpenChange={setConfirmSelected}
        onConfirm={() =>
          bulk.mutate(
            { scope: "selected", ids: selected },
            {
              onSuccess: ({ message, deleted }) => {
                toast.success(message, { description: `${deleted} notification(s) supprimée(s)` });
                setSelected([]);
                setConfirmSelected(false);
              },
              onError: (e) => toast.error(e.message),
            },
          )
        }
        title={`Supprimer ${selected.length} notification(s) ?`}
      />

      <DeleteAllDialog
        open={deleteAllOpen}
        onOpenChange={setDeleteAllOpen}
        defaultCategory={category === "all" ? "" : category}
        onDone={() => {
          setSelected([]);
          listFilters.update({ page: 1 });
        }}
      />
    </div>
  );
}
