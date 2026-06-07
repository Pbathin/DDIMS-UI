import { createFileRoute } from "@tanstack/react-router";
import { Bell, Shield, HelpCircle, Info, ChevronRight, Moon, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useTheme } from "@/lib/theme";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — DDIMS" }] }),
  component: SettingsPage,
});

const groups: { title: string; items: { icon: LucideIcon; label: string; hint?: string }[] }[] = [
  {
    title: "Preferences",
    items: [{ icon: Bell, label: "Notifications", hint: "Coming soon" }],
  },
  {
    title: "Security",
    items: [{ icon: Shield, label: "Change password", hint: "Coming soon" }],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help & FAQ" },
      { icon: Info, label: "About DDIMS" },
    ],
  },
];

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div>
      <PageHeader title="Settings" back="/profile" />
      <div className="space-y-6 px-4 py-5">
        <section>
          <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Appearance
          </h2>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex w-full items-center gap-3 px-4 py-4">
              {isDark ? (
                <Moon className="size-5 text-muted-foreground" />
              ) : (
                <Sun className="size-5 text-muted-foreground" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Dark mode</p>
                <p className="text-xs text-muted-foreground">
                  Switch between light and dark themes
                </p>
              </div>
              <Switch checked={isDark} onCheckedChange={(c) => setTheme(c ? "dark" : "light")} />
            </div>
          </div>
        </section>
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {g.title}
            </h2>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              {g.items.map((it, i) => (
                <button
                  key={it.label}
                  type="button"
                  className={`flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-accent/40 ${i > 0 ? "border-t border-border" : ""}`}
                >
                  <it.icon className="size-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{it.label}</p>
                    {it.hint && <p className="text-xs text-muted-foreground">{it.hint}</p>}
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </section>
        ))}
        <p className="text-center text-xs text-muted-foreground">DDIMS v0.1.0 • MVP</p>
      </div>
    </div>
  );
}
