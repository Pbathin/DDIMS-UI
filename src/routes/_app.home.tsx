import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Newspaper, Sparkles } from "lucide-react";
import { mockApi, type NewsPost } from "@/lib/mock-api";
import { useAuth } from "@/lib/auth";
import { OrgCard } from "@/components/OrgCard";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_app/home")({
  head: () => ({ meta: [{ title: "Home — EAE" }] }),
  component: HomePage,
});

function HomePage() {
  const { user } = useAuth();
  const orgs = useQuery({ queryKey: ["orgs"], queryFn: () => mockApi.listOrganizations() });
  const posts = useQuery({ queryKey: ["news-posts"], queryFn: () => mockApi.listNewsPosts() });
  const featured = orgs.data?.slice(0, 3) ?? [];
  const topPosts = posts.data?.slice(0, 2) ?? [];

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-primary via-primary to-[oklch(0.30_0.13_265)] px-6 pb-8 pt-9 text-primary-foreground shadow-xl lg:rounded-3xl lg:mt-2">
        <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-gold/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full bg-white/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur">
            <Sparkles className="size-3" /> Arise, Shine!
          </p>
          <h1 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight">
            Welcome, {user?.name?.split(" ")[0] ?? "Friend"}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-primary-foreground/80">
            Evangelistic Association of the East
          </p>

          <figure className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
            <blockquote className="text-[13px] italic leading-relaxed text-primary-foreground/95">
              “Arise, shine; for thy light is come, and the glory of the Lord is risen upon thee.”
            </blockquote>
            <figcaption className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-gold">
              Isaiah 60:1
            </figcaption>
          </figure>

          <div className="mt-5 flex items-center gap-3 text-[11px]">
            <HeroStat value="1924" label="Founded" />
            <span className="h-8 w-px bg-white/20" />
            <HeroStat value="100+" label="Years" />
            <span className="h-8 w-px bg-white/20" />
            <HeroStat value={String(orgs.data?.length ?? "—")} label="Organizations" />
          </div>
        </div>
      </div>

      <section className="px-4 pb-2 pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
            <Newspaper className="size-4 text-primary" /> Latest news
          </h2>
          <Link
            to="/feed"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary"
          >
            See more <ArrowRight className="size-3.5" />
          </Link>
        </div>
        {posts.isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {topPosts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </section>

      <section className="px-4 pb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Featured organizations</h2>
          <Link
            to="/organizations"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary"
          >
            See all <ArrowRight className="size-3.5" />
          </Link>
        </div>
        {orgs.isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {featured.map((o) => (
              <OrgCard key={o.id} org={o} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-base font-semibold leading-none text-gold">{value}</span>
      <span className="mt-1 text-[10px] uppercase tracking-widest text-primary-foreground/70">
        {label}
      </span>
    </div>
  );
}

function PostCard({ post }: { post: NewsPost }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
      <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-primary">
        <span>{post.category}</span>
        <span className="text-muted-foreground">·</span>
        <span className="text-muted-foreground normal-case tracking-normal">
          {new Date(post.publishedAt).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
      <h3 className="mt-1.5 text-sm font-semibold leading-snug text-foreground">{post.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <p className="mt-3 text-[11px] text-muted-foreground">— {post.author}</p>
    </article>
  );
}
