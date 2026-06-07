import { createFileRoute } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Map,
  Compass,
  Building2,
  Users,
  ScrollText,
  Settings,
} from "lucide-react";
import { AdminShell, type AdminNavItem } from "@/components/AdminShell";

const nav: ReadonlyArray<AdminNavItem> = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, section: "Overview" },
  { to: "/admin/regions", label: "Regions", icon: Map, section: "Hierarchy" },
  { to: "/admin/zones", label: "Zones", icon: Compass, section: "Hierarchy" },
  { to: "/admin/organizations", label: "Organizations", icon: Building2, section: "Manage" },
  { to: "/admin/users", label: "Users", icon: Users, section: "Manage" },
  { to: "/admin/audit", label: "Audit Logs", icon: ScrollText, section: "System" },
  { to: "/admin/settings", label: "Settings", icon: Settings, section: "System" },
];

export const Route = createFileRoute("/_eaeAdmin")({
  head: () => ({ meta: [{ title: "EAE Admin" }] }),
  component: () => (
    <AdminShell
      role="eae"
      loginPath="/admin/login"
      brandTitle="EAE Admin"
      brandSubtitle="Diocese Console"
      nav={nav}
    />
  ),
});
