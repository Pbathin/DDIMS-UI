import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  Building2,
  UserCheck,
  Clock,
  Activity,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { AdminPageHeader, KpiCard } from "@/components/AdminShell";
import { EAE_KPIS, AUDIT_LOGS, PENDING_ORGANIZATIONS, PENDING_MEMBERSHIPS } from "@/lib/admin-mock";

export const Route = createFileRoute("/_eaeAdmin/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Diocese-wide overview of users, organizations and activity."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="Total Users" value={EAE_KPIS.totalUsers.toLocaleString()} icon={Users} />
        <KpiCard label="Organizations" value={EAE_KPIS.totalOrganizations} icon={Building2} />
        <KpiCard
          label="Total Members"
          value={EAE_KPIS.totalMembers.toLocaleString()}
          icon={UserCheck}
        />
        <KpiCard
          label="Pending Orgs"
          value={EAE_KPIS.pendingOrganizations}
          icon={Clock}
          tone="warning"
        />
        <KpiCard
          label="Pending Members"
          value={EAE_KPIS.pendingMemberships}
          icon={Clock}
          tone="warning"
        />
        <KpiCard
          label="Active Sessions"
          value={EAE_KPIS.activeSessions}
          icon={Activity}
          tone="success"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <section className="rounded-xl border border-border bg-card p-4 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Pending organizations</h2>
            <Link
              to="/admin/organizations"
              className="text-xs font-medium text-primary hover:underline"
            >
              Review all <ArrowRight className="inline size-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {PENDING_ORGANIZATIONS.slice(0, 4).map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{o.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {o.category} · {o.requestedBy}
                  </p>
                </div>
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Recent activity</h2>
            <Link to="/admin/audit" className="text-xs font-medium text-primary hover:underline">
              View logs
            </Link>
          </div>
          <ul className="space-y-3">
            {AUDIT_LOGS.slice(0, 5).map((a) => (
              <li key={a.id} className="flex gap-3 text-xs">
                <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <ShieldCheck className="size-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-foreground">
                    <span className="font-medium">{a.action}</span> — {a.target}
                  </p>
                  <p className="text-muted-foreground">
                    {a.actor} · {new Date(a.at).toLocaleString()}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-4 rounded-xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Pending membership requests</h2>
          <span className="text-xs text-muted-foreground">
            {PENDING_MEMBERSHIPS.length} pending
          </span>
        </div>
        <div className="divide-y divide-border">
          {PENDING_MEMBERSHIPS.slice(0, 5).map((m) => (
            <div key={m.id} className="flex items-center justify-between py-2.5 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium">{m.memberName}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {m.email} → {m.organization}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">{m.requestedAt}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
