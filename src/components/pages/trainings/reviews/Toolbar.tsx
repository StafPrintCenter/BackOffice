import { ArrowUpDown } from "lucide-react";
import { AdminListSearch } from "@/components/site/AdminListSearch";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { REVIEW_SORT_OPTIONS, type ReviewSortBy } from "./options";

interface ReviewsToolbarProps {
  search: string;
  sortBy: ReviewSortBy;
  sortOrder: "asc" | "desc";
  totalModules: number;
  totalLessons: number;
  totalQuizzes: number;
  totalTrainings?: number;
  onSearch: (query: string) => void;
  onSortByChange: (sortBy: ReviewSortBy) => void;
  onToggleSortOrder: () => void;
}

export function ReviewsToolbar({
  search,
  sortBy,
  sortOrder,
  totalModules,
  totalLessons,
  totalQuizzes,
  totalTrainings,
  onSearch,
  onSortByChange,
  onToggleSortOrder,
}: ReviewsToolbarProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <AdminListSearch
        className="min-w-50 flex-1"
        placeholder="Rechercher une formation, un module, une leçon ou un quiz..."
        value={search}
        onSearch={onSearch}
      />
      <Select value={sortBy} onValueChange={(value) => onSortByChange(value as ReviewSortBy)}>
        <SelectTrigger className="w-50">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(REVIEW_SORT_OPTIONS).map(([key, label]) => (
            <SelectItem key={key} value={key}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button variant="outline" size="sm" onClick={onToggleSortOrder}>
        <ArrowUpDown className="h-3.5 w-3.5 mr-1" />
        {sortOrder === "asc" ? "Croissant" : "Décroissant"}
      </Button>
      {totalTrainings !== undefined && (
        <span className="ml-auto text-xs text-muted-foreground shrink-0">
          {totalModules} module{totalModules !== 1 ? "s" : ""} · {totalLessons} leçon
          {totalLessons !== 1 ? "s" : ""} · {totalQuizzes} quiz en attente sur {totalTrainings}{" "}
          formation{totalTrainings !== 1 ? "s" : ""}
        </span>
      )}
    </div>
  );
}
