import { createFileRoute } from "@tanstack/react-router";
import { Plus, Edit2, Eye, Power } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { ZONES } from "@/lib/admin-mock";
import { toast } from "sonner";

export const Route = createFileRoute("/_eaeAdmin/admin/zones")({
  component: ZonesPage,
});

function ZonesPage() {
  return (
    <div>
      <AdminPageHeader
        title="Zones"
        description="Sub-division of regions for organizational coordination."
        actions={
          <Button size="sm" onClick={() => toast.info("Create zone — coming soon")}>
            <Plus className="size-4" /> New zone
          </Button>
        }
      />
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 text-left">Zone</th>
              <th className="px-4 py-2.5 text-left">Region</th>
              <th className="px-4 py-2.5 text-right">Organizations</th>
              <th className="px-4 py-2.5 text-left">Status</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ZONES.map((z) => (
              <tr key={z.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium text-foreground">{z.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{z.regionName}</td>
                <td className="px-4 py-3 text-right tabular-nums">{z.organizations}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      z.active
                        ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"
                        : "rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                    }
                  >
                    {z.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`View ${z.name}`)}
                    >
                      <Eye className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info(`Edit ${z.name}`)}
                    >
                      <Edit2 className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        toast.success(`${z.active ? "Deactivated" : "Activated"} ${z.name}`)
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
