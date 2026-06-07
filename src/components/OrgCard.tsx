import { Link } from "@tanstack/react-router";
import { MapPin, Users } from "lucide-react";
import type { Organization } from "@/lib/mock-api";
import { CategoryIcon } from "./CategoryIcon";

export function OrgCard({ org }: { org: Organization }) {
  return (
    <Link
      to="/organizations/$orgId"
      params={{ orgId: org.id }}
      className="group flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/40"
    >
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <CategoryIcon category={org.category} className="size-6" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-foreground">{org.name}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{org.category}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" />
            {org.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5" />
            {org.members.toLocaleString()} members
          </span>
        </div>
      </div>
    </Link>
  );
}
