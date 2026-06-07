import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Newspaper, Search } from "lucide-react";
import { mockApi, type NewsPost } from "@/lib/mock-api";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/EmptyState";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/feed")({
  head: () => ({ meta: [{ title: "News Feed — EAE" }] }),
  component: FeedPage,
});

const CATEGORIES = ["All", "Announcement", "Event", "Mission", "Reflection"] as const;
type Cat = (typeof CATEGORIES)[number];
const RANGES = [
  { id: "all", label: "All time" },
  { id: "30", label: "Last 30 days" },
  { id: "90", label: "Last 90 days" },
  { id: "365", label: "This year" },
] as const;
type RangeId = (typeof RANGES)[number]["id"];

function FeedPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["news-posts"],
    queryFn: () => mockApi.listNewsPosts(),
  });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Cat>("All");
  const [range, setRange] = useState<RangeId>("all");

  const filtered = useMemo(() => {
    const list = data ?? [];
    const cutoff = range === "all" ? 0 : Date.now() - Number(range) * 86400000;
    return list.filter((p) => {
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(q.toLowerCase());
      const matchCat = cat === "All" || p.category === cat;
      const matchRange = range === "all" || new Date(p.publishedAt).getTime() >= cutoff;
      return matchQ && matchCat && matchRange;
    });
  }, [data, q, cat, range]);

  return (
    <div>
      <PageHeader title="News Feed" subtitle="Latest from the EAE community" />
      <div className="space-y-4 px-4 py-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts"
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

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {RANGES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRange(r.id)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                range === r.id
                  ? "border-accent-foreground bg-accent text-accent-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Newspaper}
            title="No posts found"
            description="Try adjusting your filters or search."
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((p) => (
              <FeedCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FeedCard({ post }: { post: NewsPost }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
      <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-primary">
        <span>{post.category}</span>
        <span className="text-muted-foreground">·</span>
        <span className="text-muted-foreground normal-case tracking-normal">
          {new Date(post.publishedAt).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
      <h3 className="mt-1.5 text-sm font-semibold leading-snug text-foreground">{post.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <p className="mt-3 text-[11px] text-muted-foreground">— {post.author}</p>
    </article>
  );
}
