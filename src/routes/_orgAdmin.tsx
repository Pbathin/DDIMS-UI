import { createFileRoute } from "@tanstack/react-router";
import {
  LayoutDashboard,
  UserCheck,
  Users,
  Building,
  Megaphone,
} from "lucide-react";
import { AdminShell, type AdminNavItem } from "@/components/AdminShell";

const nav: ReadonlyArray<AdminNavItem> = [
  { to: "/org-admin", label: "Dashboard", icon: LayoutDashboard, section: "Overview" },
  { to: "/org-admin/memberships", label: "Memberships", icon: UserCheck, section: "Manage" },
  { to: "/org-admin/members", label: "Members", icon: Users, section: "Manage" },
  { to: "/org-admin/profile", label: "Organization", icon: Building, section: "Settings" },
  { to: "/org-admin/announcements", label: "Announcements", icon: Megaphone, section: "Settings" },
];

export const Route = createFileRoute("/_orgAdmin")({
  head: () => ({ meta: [{ title: "Organization Admin" }] }),
  component: () => (
    <AdminShell
      role="org"
      loginPath="/org-admin/login"
      brandTitle="Org Admin"
      brandSubtitle="Organization Console"
      nav={nav}
    />
  ),
});