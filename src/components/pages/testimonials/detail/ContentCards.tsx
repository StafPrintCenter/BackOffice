import type { APIAdminTestimonial, AdminTestimonialPayload } from "@/data/testimonials";
import { TestimonialContentCard } from "./ContentCard";
import { TestimonialSidebarCards } from "./SidebarCards";

interface TestimonialContentCardsProps {
  testimonial: APIAdminTestimonial;
  isEditing: boolean;
  form: AdminTestimonialPayload;
  onChangeForm: (form: AdminTestimonialPayload) => void;
}

export function TestimonialContentCards(props: TestimonialContentCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2"><TestimonialContentCard {...props} /></div>
      <TestimonialSidebarCards {...props} />
    </div>
  );
}
