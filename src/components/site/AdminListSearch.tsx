import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  value: string;
  placeholder?: string;
  className?: string;
  onSearch: (value: string) => void;
}

export function AdminListSearch({
  value,
  placeholder = "Rechercher...",
  className,
  onSearch,
}: Props) {
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  return (
    <form
      className={`w-full max-w-xl ${className ?? ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(draft);
      }}
    >
      <div className="flex h-9 items-center overflow-hidden rounded-md border border-input bg-background focus-within:ring-1 focus-within:ring-ring">
        <Input
          aria-label={placeholder}
          placeholder={placeholder}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="h-full min-w-0 border-0 shadow-none focus-visible:ring-0"
        />
        <Button type="submit" className="h-full shrink-0 rounded-none">
          <Search className="mr-1 h-4 w-4" />
          Rechercher
        </Button>
      </div>
    </form>
  );
}
