import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminProject, AdminProjectPayload } from "@/data/projects";
import { ProjectContentCard } from "./ContentCard";
import { ProjectSidebarCards } from "./SidebarCards";

interface ProjectContentCardsProps {
  project: APIAdminProject;
  categories: APIAdminCategory[];
  categoryName: string;
  categoryColorClass: string;
  isEditing: boolean;
  form: AdminProjectPayload;
  onChangeForm: (form: AdminProjectPayload) => void;
}

export function ProjectContentCards(props: ProjectContentCardsProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <ProjectContentCard {...props} />
      </div>
      <ProjectSidebarCards {...props} />
    </div>
  );
}
