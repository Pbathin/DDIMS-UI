import { Church, School, HeartHandshake, Cross, type LucideIcon } from "lucide-react";
import type { OrgCategory } from "@/lib/mock-api";

const map: Record<OrgCategory, LucideIcon> = {
  Church: Church,
  Chapel: Cross,
  "Educational Institution": School,
  "Welfare Home": HeartHandshake,
};

export function CategoryIcon({
  category,
  className,
}: {
  category: OrgCategory;
  className?: string;
}) {
  const Icon = map[category];
  return <Icon className={className} />;
}
