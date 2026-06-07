import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { LogOut, type LucideIcon } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/Brand";
import { ThemeToggle } from "@/lib/theme";
import { useAdminAuth, type AdminRole } from "@/lib/admin-auth";

export interface AdminNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  section?: string;
}

interface AdminShellProps {
  role: AdminRole;
  loginPath: string;
  brandTitle: string;
  brandSubtitle: string;
  nav: ReadonlyArray<AdminNavItem>;
  children?: ReactNode;
}

export function AdminShell({
  role,
  loginPath,
  brandTitle,
  brandSubtitle,
  nav,
}: AdminShellProps) {
  const { admin, hydrated, logout } = useAdminAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!hydrated) return;
    if (!admin || admin.role !== role) {
      navigate({ to: loginPath, replace: true });
    }
  }, [hydrated, admin, role, loginPath, navigate]);

  if (!hydrated || !admin || admin.role !== role) {
    return (
      <div className="grid min-h-screen place-items-center bg-background text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  // Group by section
  const sections = nav.reduce<Record<string, AdminNavItem[]>>((acc, item) => {
    const key = item.section ?? "General";
    (acc[key] ??= []).push(item);
    return acc;
  }, {});

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <BrandMark size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{brandTitle}</p>
            <p className="truncate text-[11px] uppercase tracking-wider text-muted-foreground">
              {brandSubtitle}
            </p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {Object.entries(sections).map(([section, items]) => (
            <div key={section} className="mb-5">
              <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                {section}
              </p>
              <div className="space-y-0.5">
                {items.map((t) => {
                  const active = pathname === t.to || pathname.startsWith(t.to + "/");
                  const Icon = t.icon;
                  return (
                    <Link
                      key={t.to}
                      to={t.to}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <Icon className="size-4" />
                      <span>{t.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-border px-3 py-3">
          <div className="mb-2 flex items-center gap-2 px-2">
            <div className="grid size-8 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
              {admin.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-foreground">{admin.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">{admin.email}</p>
            </div>
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate({ to: loginPath, replace: true });
            }}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-border bg-card/95 px-4 py-3 backdrop-blur lg:hidden">
          <BrandMark size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{brandTitle}</p>
            <p className="truncate text-[10px] uppercase tracking-wider text-muted-foreground">
              {brandSubtitle}
            </p>
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => {
              logout();
              navigate({ to: loginPath, replace: true });
            }}
            className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-muted"
            aria-label="Sign out"
          >
            <LogOut className="size-4" />
          </button>
        </header>
        {/* Mobile sub-nav (horizontal scroll) */}
        <nav className="sticky top-[57px] z-20 flex gap-1 overflow-x-auto border-b border-border bg-card/95 px-3 py-2 backdrop-blur lg:hidden">
          {nav.map((t) => {
            const active = pathname === t.to || pathname.startsWith(t.to + "/");
            const Icon = t.icon;
            return (
              <Link
                key={t.to}
                to={t.to}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-3.5" />
                {t.label}
              </Link>
            );
          })}
        </nav>
        <main className="flex-1">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: "default" | "warning" | "success";
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {Icon && (
          <div
            className={cn(
              "grid size-8 place-items-center rounded-md",
              tone === "warning" && "bg-amber-500/15 text-amber-600 dark:text-amber-400",
              tone === "success" && "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              tone === "default" && "bg-primary/10 text-primary",
            )}
          >
            <Icon className="size-4" />
          </div>
        )}
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}