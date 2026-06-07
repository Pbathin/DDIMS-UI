import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X, Pause, Play } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { PENDING_MEMBERSHIPS, type PendingMembership } from "@/lib/admin-mock";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_orgAdmin/org-admin/memberships")({
  component: MembershipsPage,
});

type Filter = "all" | "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";

function MembershipsPage() {
  const [rows, setRows] = useState<PendingMembership[]>(PENDING_MEMBERSHIPS);
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  function update(id: string, status: PendingMembership["status"], label: string) {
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
        title="Membership requests"
        description="Approve, reject, suspend or reactivate memberships for your organization."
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
              <th className="px-4 py-2.5 text-left">Member</th>
              <th className="hidden px-4 py-2.5 text-left md:table-cell">Email</th>
              <th className="px-4 py-2.5 text-left">Date</th>
              <th className="px-4 py-2.5 text-left">Status</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.map((m) => (
              <tr key={m.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium text-foreground">{m.memberName}</td>
                <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">{m.email}</td>
                <td className="px-4 py-3 text-muted-foreground">{m.requestedAt}</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      m.status === "PENDING" &&
                        "bg-amber-500/15 text-amber-700 dark:text-amber-400",
                      m.status === "APPROVED" &&
                        "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
                      m.status === "REJECTED" && "bg-destructive/15 text-destructive",
                      m.status === "SUSPENDED" && "bg-muted text-muted-foreground",
                    )}
                  >
                    {m.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-end gap-1">
                    {m.status === "PENDING" && (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-emerald-600"
                          onClick={() => update(m.id, "APPROVED", `Approved ${m.memberName}`)}
                        >
                          <Check className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => update(m.id, "REJECTED", `Rejected ${m.memberName}`)}
                        >
                          <X className="size-4" />
                        </Button>
                      </>
                    )}
                    {m.status === "APPROVED" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => update(m.id, "SUSPENDED", `Suspended ${m.memberName}`)}
                      >
                        <Pause className="size-4" />
                      </Button>
                    )}
                    {m.status === "SUSPENDED" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => update(m.id, "APPROVED", `Reactivated ${m.memberName}`)}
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
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No memberships match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
