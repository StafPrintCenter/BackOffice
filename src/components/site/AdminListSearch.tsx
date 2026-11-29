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
      className={`flex w-full max-w-xl gap-2 ${className ?? ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(draft);
      }}
    >
      <Input
        aria-label={placeholder}
        placeholder={placeholder}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      <Button type="submit">
        <Search className="mr-1 h-4 w-4" />
        Rechercher
      </Button>
    </form>
  );
}
