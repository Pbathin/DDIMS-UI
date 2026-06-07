import type { MembershipStatus } from "@/lib/mock-api";
import { cn } from "@/lib/utils";

const styles: Record<MembershipStatus, { label: string; cls: string }> = {
  PENDING: {
    label: "Pending",
    cls: "bg-status-pending/15 text-status-pending border-status-pending/30",
  },
  APPROVED: {
    label: "Approved",
    cls: "bg-status-approved/15 text-status-approved border-status-approved/30",
  },
  REJECTED: {
    label: "Rejected",
    cls: "bg-status-rejected/15 text-status-rejected border-status-rejected/30",
  },
  SUSPENDED: {
    label: "Suspended",
    cls: "bg-status-suspended/15 text-status-suspended border-status-suspended/30",
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: MembershipStatus;
  className?: string;
}) {
  const s = styles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        s.cls,
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}
