import type { Column } from "@/components/site/DataTable";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminFaq } from "@/data/faqs";

export function getFaqTableColumns(categories: APIAdminCategory[]): Column<APIAdminFaq>[] {
  return [
    { key: "order", label: "#", render: (faq) => <span className="font-mono text-xs font-medium text-primary">{faq.order}</span> },
    { key: "question", label: "Question", render: (faq) => <div className="font-medium max-w-md">{faq.question}</div> },
    {
      key: "category",
      label: "Catégorie",
      render: (faq) => {
        const category = categories.find(
          (item) =>
            item.id === faq.categoryId ||
            item.name.toLowerCase() ===
              (typeof faq.category === "string" ? faq.category.toLowerCase() : ""),
        );
        const name = typeof faq.category === "string" ? faq.category : category?.name || "Sans catégorie";
        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${category?.colorClass || "bg-slate-100 text-slate-700"}`}>
            {name}
          </span>
        );
      },
    },
    { key: "answer", label: "Réponse", render: (faq) => <div className="max-w-md line-clamp-2 text-muted-foreground text-xs">{faq.answer}</div> },
  ];
}
