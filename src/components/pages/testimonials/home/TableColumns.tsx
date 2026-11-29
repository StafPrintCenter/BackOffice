import { Star } from "lucide-react";
import type { Column } from "@/components/site/DataTable";
import type { APIAdminTestimonial } from "@/data/testimonials";

export const testimonialTableColumns: Column<APIAdminTestimonial>[] = [
  {
    key: "name",
    label: "Nom",
    render: (testimonial) => (
      <div>
        <div className="font-medium">{testimonial.name}</div>
        <div className="font-mono text-xs font-medium text-primary">{testimonial.role}</div>
      </div>
    ),
  },
  {
    key: "rating",
    label: "Note",
    render: (testimonial) => (
      <div className="flex gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star key={index} className="h-3 w-3 fill-primary text-primary" />
        ))}
      </div>
    ),
  },
  {
    key: "quote",
    label: "Citation",
    render: (testimonial) => <div className="max-w-md text-muted-foreground line-clamp-1 italic">"{testimonial.quote}"</div>,
  },
  {
    key: "featured",
    label: "En vedette",
    render: (testimonial) => testimonial.featured
      ? <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">Oui</span>
      : <span className="text-xs text-muted-foreground">-</span>,
  },
];
