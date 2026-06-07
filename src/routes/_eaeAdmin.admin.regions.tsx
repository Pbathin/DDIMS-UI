import { createFileRoute } from "@tanstack/react-router";
import { Plus, Edit2, Eye, Power } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { REGIONS } from "@/lib/admin-mock";
import { toast } from "sonner";

export const Route = createFileRoute("/_eaeAdmin/admin/regions")({
  component: RegionsPage,
});

function RegionsPage() {
  return (
    <div>
      <AdminPageHeader
        title="Regions"
        description="Top-level administrative hierarchy for the diocese."
        actions={
          <Button size="sm" onClick={() => toast.info("Create region — coming soon")}>
            <Plus className="size-4" /> New region
          </Button>
        }
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 text-left">Region</th>
              <th className="px-4 py-2.5 text-left">Code</th>
              <th className="px-4 py-2.5 text-right">Zones</th>
              <th className="px-4 py-2.5 text-right">Organizations</th>
              <th className="px-4 py-2.5 text-left">Status</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {REGIONS.map((r) => (
              <tr key={r.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium text-foreground">{r.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.code}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.zones}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.organizations}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      r.active
                        ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"
                        : "rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                    }
                  >
                    {r.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`View ${r.name}`)}
                    >
                      <Eye className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`Edit ${r.name}`)}
                    >
                      <Edit2 className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        toast.success(`${r.active ? "Deactivated" : "Activated"} ${r.name}`)
                      }
                    >
                      <Power className="size-4" />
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
