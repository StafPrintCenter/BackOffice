import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { SHORT_LINK_CATEGORIES } from "@/data/shortlinks";
import type { AdminShortLinkPayload, APIAdminShortLinkDetail } from "@/data/shortlinks";

export function ShortLinkContentCard({
  link,
  form,
  isEditing,
  categoryLabel,
  categoryColorClass,
  copied,
  onChangeForm,
  onCopy,
}: {
  link: APIAdminShortLinkDetail;
  form: AdminShortLinkPayload;
  isEditing: boolean;
  categoryLabel: string;
  categoryColorClass: string;
  copied: boolean;
  onChangeForm: (form: AdminShortLinkPayload) => void;
  onCopy: () => void;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6">
      {isEditing ? (
        <div className="space-y-4">
          <div>
            <Label>URL longue</Label>
            <Input
              value={form.long_url}
              onChange={(event) => onChangeForm({ ...form, long_url: event.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Alias</Label>
              <Input
                value={form.alias ?? ""}
                onChange={(event) => onChangeForm({ ...form, alias: event.target.value })}
              />
            </div>
            <div>
              <Label>Catégorie</Label>
              <select
                value={form.category}
                onChange={(event) => onChangeForm({ ...form, category: event.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {SHORT_LINK_CATEGORIES.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label>Activation</Label>
              <Input
                type="date"
                value={form.activate_at ?? ""}
                onChange={(event) => onChangeForm({ ...form, activate_at: event.target.value })}
              />
            </div>
            <div>
              <Label>Expiration</Label>
              <Input
                type="date"
                value={form.expires_at ?? ""}
                onChange={(event) => onChangeForm({ ...form, expires_at: event.target.value })}
              />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <Label className="cursor-pointer">Actif</Label>
            <Switch
              checked={!!form.is_active}
              onCheckedChange={(value) => onChangeForm({ ...form, is_active: value })}
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs uppercase text-muted-foreground">Alias</div>
            <a
              href={link.shortUrl}
              target="_blank"
              rel="noreferrer"
              className="font-display text-2xl font-bold text-primary hover:underline"
            >
              /{link.alias}
            </a>
            <a
              href={link.longUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block break-all text-xs text-muted-foreground hover:underline"
            >
              ↳ {link.longUrl}
            </a>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Catégorie</span>
              <span
                className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${categoryColorClass}`}
              >
                {categoryLabel}
              </span>
              <span>
                · Actif <b className="text-foreground">{link.isActive ? "Oui" : "Non"}</b>
              </span>
              {link.expiresAt && (
                <span>
                  · Expire le <b className="text-foreground">{link.expiresAt.slice(0, 10)}</b>
                </span>
              )}
            </div>
          </div>
          <Button onClick={onCopy} variant={copied ? "outline" : "default"}>
            {copied ? (
              <>
                <Check className="mr-1 h-4 w-4 text-emerald-600" /> Copié !
              </>
            ) : (
              <>
                <Copy className="mr-1 h-4 w-4" /> Copier
              </>
            )}
          </Button>
        </div>
      )}
    </section>
  );
}
