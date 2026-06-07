import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AdminPageHeader } from "@/components/AdminShell";
import { AUDIT_LOGS, type AuditLog } from "@/lib/admin-mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_eaeAdmin/admin/audit")({
  component: AuditPage,
});

const CATEGORIES: Array<AuditLog["category"] | "All"> = [
  "All",
  "Auth",
  "Membership",
  "Organization",
  "User",
  "System",
];

function AuditPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const logs = cat === "All" ? AUDIT_LOGS : AUDIT_LOGS.filter((l) => l.category === cat);

  return (
    <div>
      <AdminPageHeader
        title="Audit logs"
        description="Immutable record of administrative and system events."
      />
      <div className="mb-3 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              cat === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 text-left">When</th>
              <th className="px-4 py-2.5 text-left">Actor</th>
              <th className="px-4 py-2.5 text-left">Action</th>
              <th className="px-4 py-2.5 text-left">Target</th>
              <th className="px-4 py-2.5 text-left">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {logs.map((l) => (
              <tr key={l.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {new Date(l.at).toLocaleString()}
                </td>
                <td className="px-4 py-3 font-mono text-xs">{l.actor}</td>
                <td className="px-4 py-3 font-medium">{l.action}</td>
                <td className="px-4 py-3 text-muted-foreground">{l.target}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {l.category}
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
