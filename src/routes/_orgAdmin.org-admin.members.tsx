import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Download } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ORG_MEMBERS } from "@/lib/admin-mock";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_orgAdmin/org-admin/members")({
  component: MembersPage,
});

type StatusFilter = "all" | "ACTIVE" | "SUSPENDED";

function MembersPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");

  const filtered = ORG_MEMBERS.filter(
    (m) =>
      (status === "all" || m.status === status) &&
      [m.name, m.email, m.phone].join(" ").toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      <AdminPageHeader
        title="Member directory"
        description="Browse, search, filter and export members of your organization."
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.success("Member list exported (CSV)")}
          >
            <Download className="size-4" /> Export
          </Button>
        }
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search members"
            className="h-9 pl-8"
          />
        </div>
        <div className="flex gap-1">
          {(["all", "ACTIVE", "SUSPENDED"] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                status === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {s === "all" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <p className="ml-auto text-xs text-muted-foreground">{filtered.length} members</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 text-left">Name</th>
              <th className="hidden px-4 py-2.5 text-left md:table-cell">Contact</th>
              <th className="px-4 py-2.5 text-left">Joined</th>
              <th className="px-4 py-2.5 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((m) => (
              <tr key={m.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium text-foreground">{m.name}</td>
                <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                  <p>{m.email}</p>
                  <p>{m.phone}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{m.joinedAt}</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      m.status === "ACTIVE"
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {m.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
