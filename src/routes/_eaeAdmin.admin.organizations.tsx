import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X, Pause, Play, Eye, Edit2 } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { PENDING_ORGANIZATIONS, type PendingOrganization } from "@/lib/admin-mock";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_eaeAdmin/admin/organizations")({
  component: OrganizationsPage,
});

type Filter = "all" | "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";

function OrganizationsPage() {
  const [rows, setRows] = useState<PendingOrganization[]>(PENDING_ORGANIZATIONS);
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  function update(id: string, status: PendingOrganization["status"], label: string) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    toast.success(label);
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "PENDING", label: "Pending" },
    { key: "APPROVED", label: "Approved" },
    { key: "REJECTED", label: "Rejected" },
    { key: "SUSPENDED", label: "Suspended" },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Organizations"
        description="Approve, reject, suspend or edit organizations across the diocese."
      />
      <div className="mb-3 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              filter === f.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 text-left">Organization</th>
              <th className="px-4 py-2.5 text-left">Category</th>
              <th className="px-4 py-2.5 text-left">Requested by</th>
              <th className="px-4 py-2.5 text-left">Date</th>
              <th className="px-4 py-2.5 text-left">Status</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.map((o) => (
              <tr key={o.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium text-foreground">{o.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.category}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.requestedBy}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.requestedAt}</td>
                <td className="px-4 py-3">
                  <StatusPill status={o.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`View ${o.name}`)}
                    >
                      <Eye className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`Edit ${o.name}`)}
                    >
                      <Edit2 className="size-4" />
                    </Button>
                    {o.status === "PENDING" && (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-emerald-600"
                          onClick={() => update(o.id, "APPROVED", `Approved ${o.name}`)}
                        >
                          <Check className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => update(o.id, "REJECTED", `Rejected ${o.name}`)}
                        >
                          <X className="size-4" />
                        </Button>
                      </>
                    )}
                    {o.status === "APPROVED" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => update(o.id, "SUSPENDED", `Suspended ${o.name}`)}
                      >
                        <Pause className="size-4" />
                      </Button>
                    )}
                    {o.status === "SUSPENDED" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => update(o.id, "APPROVED", `Activated ${o.name}`)}
                      >
                        <Play className="size-4" />
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No organizations match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: PendingOrganization["status"] }) {
  const map = {
    PENDING: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    APPROVED: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    REJECTED: "bg-destructive/15 text-destructive",
    SUSPENDED: "bg-muted text-muted-foreground",
  } as const;
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        map[status],
      )}
    >
      {status}
    </span>
  );
}
