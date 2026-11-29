import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminFaq, AdminFaqPayload } from "@/data/faqs";
import { FaqContentCard } from "./ContentCard";
import { FaqSidebarCards } from "./SidebarCards";

interface FaqContentCardsProps {
  faq: APIAdminFaq;
  categories: APIAdminCategory[];
  isEditing: boolean;
  form: AdminFaqPayload;
  onChangeForm: (form: AdminFaqPayload) => void;
}

export function FaqContentCards(props: FaqContentCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <FaqContentCard {...props} />
      </div>
      <FaqSidebarCards {...props} />
    </div>
  );
}
