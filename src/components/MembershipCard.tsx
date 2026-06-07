import type { Membership } from "@/lib/mock-api";
import { CategoryIcon } from "./CategoryIcon";
import { StatusBadge } from "./StatusBadge";

export function MembershipCard({ membership }: { membership: Membership }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <CategoryIcon category={membership.category} className="size-6" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-semibold text-foreground">
            {membership.organizationName}
          </h3>
          <StatusBadge status={membership.status} />
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{membership.category}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Requested {new Date(membership.requestedAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
