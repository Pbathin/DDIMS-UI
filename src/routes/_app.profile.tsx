import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Settings, ChevronRight, LogOut, Mail, Phone, BadgeCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MembershipCard } from "@/components/MembershipCard";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "@tanstack/react-router";
import { mockApi } from "@/lib/mock-api";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile — DDIMS" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const memberships = useQuery({
    queryKey: ["my-memberships"],
    queryFn: () => mockApi.listMyMemberships(),
  });
  const approved = memberships.data?.filter((m) => m.status === "APPROVED").length ?? 0;
  const pending = memberships.data?.filter((m) => m.status === "PENDING").length ?? 0;

  return (
    <div>
      <PageHeader title="Profile" />
      <div className="space-y-5 px-4 py-5">
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground text-lg font-semibold">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-foreground">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">Registered Member</p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card">
          <InfoRow icon={Phone} label="Phone" value={user?.phone ?? "—"} />
          <div className="mx-4 h-px bg-border" />
          <InfoRow icon={Mail} label="Email" value={user?.email ?? "—"} />
        </div>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <BadgeCheck className="size-4 text-primary" /> My memberships
            </h2>
            <Link to="/memberships" className="text-xs font-medium text-primary">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-card p-3">
              <p className="text-xs text-muted-foreground">Approved</p>
              {memberships.isLoading ? (
                <Skeleton className="mt-1 h-6 w-10" />
              ) : (
                <p className="mt-0.5 text-xl font-semibold text-foreground">{approved}</p>
              )}
            </div>
            <div className="rounded-xl border border-border bg-card p-3">
              <p className="text-xs text-muted-foreground">Pending</p>
              {memberships.isLoading ? (
                <Skeleton className="mt-1 h-6 w-10" />
              ) : (
                <p className="mt-0.5 text-xl font-semibold text-foreground">{pending}</p>
              )}
            </div>
          </div>
          {memberships.data && memberships.data.length > 0 && (
            <div className="mt-3 space-y-3">
              {memberships.data.slice(0, 2).map((m) => (
                <MembershipCard key={m.id} membership={m} />
              ))}
            </div>
          )}
        </section>

        <div className="rounded-xl border border-border bg-card">
          <Link to="/settings" className="flex items-center gap-3 px-4 py-4 hover:bg-accent/40">
            <Settings className="size-5 text-muted-foreground" />
            <span className="flex-1 text-sm font-medium text-foreground">Settings</span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => {
            logout();
            navigate({ to: "/welcome", replace: true });
          }}
          className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-4">
      <Icon className="size-5 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}
