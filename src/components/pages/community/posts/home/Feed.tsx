import { Loader2, Plus } from "lucide-react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useCommunityCategories, usePostsList } from "@/stores/useCommunityStore";
import {
  useAdminListFilters,
  getAdminListBoolean,
  getAdminListPage,
  getAdminListString,
} from "@/lib/filters/list";
import {
  AUTHOR_ROLE_LABELS,
  POST_SORT_LABELS,
  POST_STATUS_LABELS,
  POST_TYPES,
  type AuthorRole,
  type PostSort,
  type PostStatus,
  type PostType,
} from "@/data/community";
import { Pager } from "@/components/pages/trainings/sessions/Pager";
import { AdminListSearch } from "@/components/site/AdminListSearch";
import { Button } from "@/components/ui/button";
import { EMPTY_POST_FILTERS, PostFilters, type PostFiltersValue, PostCard } from ".";

export function CommunityFeed({ onCreate }: { onCreate?: () => void }) {
  const listFilters = useAdminListFilters("community-posts");
  const includeInactive = getAdminListBoolean(listFilters.values, "includeInactive");
  const typeValue = getAdminListString(listFilters.values, "type");
  const roleValue = getAdminListString(listFilters.values, "authorRole");
  const statusValue = getAdminListString(listFilters.values, "status");
  const sortValue = getAdminListString(listFilters.values, "sort", "recent");
  const scopeValue = getAdminListString(listFilters.values, "scope");
  const filters: PostFiltersValue = {
    query: getAdminListString(listFilters.values, "query"),
    categoryId: getAdminListString(listFilters.values, "categoryId"),
    type: POST_TYPES.find((value) => value === typeValue) ?? "",
    scope: scopeValue === "general" || scopeValue === "training" ? scopeValue : "",
    authorRole:
      (Object.keys(AUTHOR_ROLE_LABELS) as AuthorRole[]).find((value) => value === roleValue) ?? "",
    status:
      (Object.keys(POST_STATUS_LABELS) as PostStatus[]).find((value) => value === statusValue) ??
      "",
    sort:
      (Object.keys(POST_SORT_LABELS) as PostSort[]).find((value) => value === sortValue) ??
      "recent",
    mine: getAdminListBoolean(listFilters.values, "mine"),
    pinned: getAdminListBoolean(listFilters.values, "pinned"),
    unanswered: getAdminListBoolean(listFilters.values, "unanswered"),
    includeInactive,
  };
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "perPage", 12);
  const debouncedQuery = useDebouncedValue(filters.query, 400);

  const { categories } = useCommunityCategories({ includeInactive });
  const { posts, meta, isLoading, isError } = usePostsList({
    query: debouncedQuery,
    categoryId: filters.categoryId,
    type: filters.type,
    scope: filters.scope,
    authorRole: filters.authorRole,
    status: filters.status,
    sort: filters.sort,
    mine: filters.mine,
    pinned: filters.pinned,
    unanswered: filters.unanswered,
    page,
    perPage,
  });

  const updateFilters = (value: PostFiltersValue) => {
    listFilters.update({
      query: value.query || undefined,
      categoryId: value.categoryId || undefined,
      type: value.type || undefined,
      scope: value.scope || undefined,
      authorRole: value.authorRole || undefined,
      status: value.status || undefined,
      sort: value.sort,
      mine: value.mine || undefined,
      pinned: value.pinned || undefined,
      unanswered: value.unanswered || undefined,
      includeInactive: value.includeInactive || undefined,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AdminListSearch
          value={filters.query}
          placeholder="Rechercher une publication…"
          className="flex-1"
          onSearch={(query) => listFilters.update({ query: query || undefined })}
        />
        {onCreate && (
          <Button onClick={onCreate}>
            <Plus className="mr-1 h-4 w-4" /> Publier
          </Button>
        )}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="min-w-0 space-y-4">
          {meta && (
            <p className="text-xs text-muted-foreground">
              {meta.total} publication{meta.total > 1 ? "s" : ""}
            </p>
          )}
          {isLoading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Chargement…
            </div>
          ) : isError ? (
            <p className="text-sm text-destructive">Impossible de charger les publications.</p>
          ) : posts.length === 0 ? (
            <p className="rounded-xl border border-dashed py-16 text-center text-sm text-muted-foreground">
              Aucune publication ne correspond.
            </p>
          ) : (
            <div className="space-y-4">
              {posts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          )}

          {meta && (
            <Pager
              page={meta.currentPage}
              lastPage={meta.lastPage}
              total={meta.total}
              onChange={(nextPage) => listFilters.update({ page: nextPage })}
            />
          )}
        </section>
        <aside className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-sm font-semibold">Filtres</h2>
          <PostFilters
            value={filters}
            onChange={updateFilters}
            categories={categories}
            compact
            showSearch={false}
          />
        </aside>
      </div>
    </div>
  );
}
