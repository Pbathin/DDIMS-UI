import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Search, Building2, ArrowDownAZ, Users as UsersIcon, Calendar } from "lucide-react";
import { mockApi, type OrgCategory } from "@/lib/mock-api";
import { OrgCard } from "@/components/OrgCard";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/organizations/")({
  head: () => ({ meta: [{ title: "Organizations — DDIMS" }] }),
  component: OrgsPage,
});

const CATEGORIES: ("All" | OrgCategory)[] = [
  "All",
  "Church",
  "Chapel",
  "Educational Institution",
  "Welfare Home",
];
const SORTS = [
  { id: "name", label: "Name", icon: ArrowDownAZ },
  { id: "members", label: "Members", icon: UsersIcon },
  { id: "year", label: "Established", icon: Calendar },
] as const;
type SortId = (typeof SORTS)[number]["id"];

function OrgsPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["orgs"],
    queryFn: () => mockApi.listOrganizations(),
  });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | OrgCategory>("All");
  const [sort, setSort] = useState<SortId>("name");

  const filtered = useMemo(() => {
    const list = data ?? [];
    const f = list.filter((o) => {
      const matchCat = cat === "All" || o.category === cat;
      const matchQ =
        !q ||
        o.name.toLowerCase().includes(q.toLowerCase()) ||
        o.location.toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
    return [...f].sort((a, b) => {
      if (sort === "members") return b.members - a.members;
      if (sort === "year") return a.establishedYear - b.establishedYear;
      return a.name.localeCompare(b.name);
    });
  }, [data, q, cat, sort]);

  return (
    <div>
      <PageHeader title="Organizations" subtitle="Discover communities around you" />
      <div className="space-y-4 px-4 py-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or location"
            className="h-12 rounded-[10px] pl-9"
          />
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Sort
          </span>
          {SORTS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSort(s.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                  sort === s.id
                    ? "border-foreground/30 bg-foreground/5 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-3.5" />
                {s.label}
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : isError ? (
          <EmptyState
            icon={Building2}
            title="Couldn't load organizations"
            description="Something went wrong. Please try again."
            action={
              <button
                onClick={() => refetch()}
                className="rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                Retry
              </button>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No organizations found"
            description="Try adjusting your search or selecting a different category."
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((o) => (
              <OrgCard key={o.id} org={o} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
