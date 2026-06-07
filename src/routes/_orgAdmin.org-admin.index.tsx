import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, Clock, Pause, Megaphone, ArrowRight } from "lucide-react";
import { AdminPageHeader, KpiCard } from "@/components/AdminShell";
import { ORG_KPIS, PENDING_MEMBERSHIPS, ANNOUNCEMENTS } from "@/lib/admin-mock";
import { useAdminAuth } from "@/lib/admin-auth";

export const Route = createFileRoute("/_orgAdmin/org-admin/")({
  component: OrgAdminDashboard,
});

function OrgAdminDashboard() {
  const { admin } = useAdminAuth();
  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description={
          admin?.organizationName
            ? `Managing ${admin.organizationName}`
            : "Manage your organization."
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Total Members" value={ORG_KPIS.totalMembers} icon={Users} />
        <KpiCard
          label="Pending Requests"
          value={ORG_KPIS.pendingRequests}
          icon={Clock}
          tone="warning"
        />
        <KpiCard label="Suspended Members" value={ORG_KPIS.suspendedMembers} icon={Pause} />
        <KpiCard
          label="Announcements"
          value={ORG_KPIS.announcements}
          icon={Megaphone}
          tone="success"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Pending requests</h2>
            <Link
              to="/org-admin/memberships"
              className="text-xs font-medium text-primary hover:underline"
            >
              Review <ArrowRight className="inline size-3" />
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {PENDING_MEMBERSHIPS.slice(0, 5).map((m) => (
              <li key={m.id} className="flex items-center justify-between py-2.5 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{m.memberName}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.email}</p>
                </div>
                <p className="text-xs text-muted-foreground">{m.requestedAt}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Recent announcements</h2>
            <Link
              to="/org-admin/announcements"
              className="text-xs font-medium text-primary hover:underline"
            >
              Manage <ArrowRight className="inline size-3" />
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {ANNOUNCEMENTS.slice(0, 4).map((a) => (
              <li key={a.id} className="py-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-medium">{a.title}</p>
                  <span
                    className={
                      a.status === "PUBLISHED"
                        ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"
                        : "rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                    }
                  >
                    {a.status}
                  </span>
                </div>
                <p className="line-clamp-1 text-xs text-muted-foreground">{a.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
