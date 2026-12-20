import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { Home, Building2, User, Settings, Newspaper, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/Brand";
import { ThemeToggle } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { useEffect } from "react";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/feed", label: "Feed", icon: Newspaper },
  { to: "/organizations", label: "Organizations", icon: Building2 },
  { to: "/profile", label: "Profile", icon: User },
] as const;

const desktopNav = [
  ...tabs,
  { to: "/about", label: "About", icon: Info },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, hydrated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && !user) {
      void navigate({ to: "/welcome", replace: true });
    }
  }, [hydrated, user, navigate]);

  // Never mount the protected outlet until the client demo session is restored.
  // This also prevents protected content from being rendered during SSR.
  if (!hydrated || !user) {
    return (
      <div
        role="status"
        className="grid min-h-screen place-items-center bg-background text-sm text-muted-foreground"
      >
        Loading…
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background lg:max-w-none lg:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-border lg:bg-card">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
          <BrandMark size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">EAE</p>
            <p className="truncate text-xs text-muted-foreground">Arise, Shine! · Since 1924</p>
          </div>
          <ThemeToggle className="ml-auto" />
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {desktopNav.map((t) => {
            const active = pathname === t.to || pathname.startsWith(t.to + "/");
            const Icon = t.icon;
            return (
              <Link
                key={t.to}
                to={t.to}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-5" />
                <span>{t.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 pb-24 lg:pb-0">
        <div className="lg:mx-auto lg:max-w-5xl lg:px-8 lg:py-6">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex w-full max-w-md items-stretch justify-around px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2">
          {tabs.map((t) => {
            const active = pathname === t.to || pathname.startsWith(t.to + "/");
            const Icon = t.icon;
            return (
              <Link
                key={t.to}
                to={t.to}
                className={cn(
                  "flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-xs font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className={cn("size-5", active && "stroke-[2.5]")} />
                <span>{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
