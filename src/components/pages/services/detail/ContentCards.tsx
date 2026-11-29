import type { AdminServicePayload, APIAdminServiceDetail } from "@/data/services";
import { ServiceContentCard } from "./ContentCard";
import { ServiceSettingsSidebarCard } from "./SettingsSidebarCard";

interface ServiceContentCardsProps {
  service: APIAdminServiceDetail;
  isEditing: boolean;
  form: AdminServicePayload;
  onChangeForm: (form: AdminServicePayload) => void;
}

export function ServiceContentCards({ service, isEditing, form, onChangeForm }: ServiceContentCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <ServiceContentCard service={service} isEditing={isEditing} form={form} onChangeForm={onChangeForm} />
      </div>
      <div className="space-y-6 lg:col-span-1">
        <ServiceSettingsSidebarCard service={service} isEditing={isEditing} form={form} onChangeForm={onChangeForm} />
      </div>
    </div>
  );
}
