import { useAdminAuth } from "@/hooks/useAdminAuth";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationBell } from "@/components/pages/notifications/shared";
import { useHealthToasts } from "@/components/pages/health/useHealthToasts";
import { SpaceUserDropdown } from "./";
import { GlobalSearch } from "./GlobalSearch";

export function SpaceHeader({
  user,
  onDisconnectClick,
}: {
  user: ReturnType<typeof useAdminAuth>["user"];
  onDisconnectClick: () => void;
}) {
  useHealthToasts();

  return (
    <header className="flex items-center gap-3 bg-card/80 backdrop-blur border-b px-5 h-14 shrink-0">
      <SidebarTrigger />
      <div className="font-display font-semibold text-sm">Admin</div>
      <div className="ml-auto flex items-center gap-3">
        <GlobalSearch />
        <NotificationBell />
        <SpaceUserDropdown user={user} onDisconnectClick={onDisconnectClick} />
      </div>
    </header>
  );
}
