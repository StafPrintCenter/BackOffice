import type { ElementType, ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function SectionHeader({
  icon: Icon,
  title,
  isOpen,
  onToggle,
  action,
}: {
  icon: ElementType;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <button type="button" onClick={onToggle} className="flex items-center gap-2 font-display text-lg font-semibold">
        <Icon className="h-5 w-5 text-primary" />
        {title}
        {isOpen ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      {action}
    </div>
  );
}
