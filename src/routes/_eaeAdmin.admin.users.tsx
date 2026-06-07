import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Pause, Play, LogOut, Eye } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ADMIN_USERS, type AdminUserRow } from "@/lib/admin-mock";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_eaeAdmin/admin/users")({
  component: UsersPage,
});

function UsersPage() {
  const [rows, setRows] = useState<AdminUserRow[]>(ADMIN_USERS);
  const [q, setQ] = useState("");

  const filtered = rows.filter((r) =>
    [r.name, r.email, r.phone, r.organization].join(" ").toLowerCase().includes(q.toLowerCase()),
  );

  function toggle(id: string) {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE" } : r,
      ),
    );
    const r = rows.find((u) => u.id === id);
    toast.success(`${r?.status === "ACTIVE" ? "Suspended" : "Activated"} ${r?.name}`);
  }

  return (
    <div>
      <AdminPageHeader
        title="Users"
        description="Manage all platform users across organizations."
      />
      <div className="mb-3 flex items-center gap-2">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, email, phone, organization"
            className="h-9 pl-8"
          />
        </div>
        <p className="ml-auto text-xs text-muted-foreground">{filtered.length} users</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 text-left">Name</th>
              <th className="hidden px-4 py-2.5 text-left md:table-cell">Contact</th>
              <th className="hidden px-4 py-2.5 text-left md:table-cell">Organization</th>
              <th className="px-4 py-2.5 text-right">Memberships</th>
              <th className="px-4 py-2.5 text-left">Status</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium text-foreground">{u.name}</td>
                <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                  <p>{u.email}</p>
                  <p>{u.phone}</p>
                </td>
                <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                  {u.organization}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{u.memberships}</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      u.status === "ACTIVE"
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`View ${u.name}`)}
                    >
                      <Eye className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => toggle(u.id)}>
                      {u.status === "ACTIVE" ? (
                        <Pause className="size-4" />
                      ) : (
                        <Play className="size-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.success(`Forced logout: ${u.name}`)}
                    >
                      <LogOut className="size-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
