import type { APIAdminStat, AdminStatPayload } from "@/data/stats";
import { StatContentCard } from "./ContentCard";
import { StatSidebarCards } from "./SidebarCards";

interface StatContentCardsProps {
  stat: APIAdminStat;
  form: AdminStatPayload;
  isEditing: boolean;
  currentKeyLabel: string;
  onChangeForm: (form: AdminStatPayload) => void;
}

export function StatContentCards(props: StatContentCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2"><StatContentCard {...props} /></div>
      <StatSidebarCards {...props} />
    </div>
  );
}
