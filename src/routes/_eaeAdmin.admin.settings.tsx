import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_eaeAdmin/admin/settings")({
  component: SettingsPage,
});

const TABS = ["Categories", "Configurations", "Membership rules", "Security policies"] as const;
type Tab = (typeof TABS)[number];

function SettingsPage() {
  const [tab, setTab] = useState<Tab>("Categories");

  return (
    <div>
      <AdminPageHeader
        title="System settings"
        description="Configure platform-wide categories, rules and policies."
      />
      <div className="mb-4 flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              tab === t
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <section className="rounded-xl border border-border bg-card p-5">
        {tab === "Categories" && <CategoriesPanel />}
        {tab === "Configurations" && <ConfigPanel />}
        {tab === "Membership rules" && <RulesPanel />}
        {tab === "Security policies" && <SecurityPanel />}
      </section>
    </div>
  );
}

function CategoriesPanel() {
  const [items, setItems] = useState([
    "Church",
    "Chapel",
    "Educational Institution",
    "Welfare Home",
  ]);
  const [val, setVal] = useState("");
  return (
    <div>
      <h2 className="text-sm font-semibold">Organization categories</h2>
      <p className="mt-1 text-xs text-muted-foreground">Used when approving new organizations.</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs">
            {i}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex max-w-md gap-2">
        <Input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="New category"
          className="h-9"
        />
        <Button
          size="sm"
          onClick={() => {
            if (!val.trim()) return;
            setItems((p) => [...p, val.trim()]);
            setVal("");
            toast.success("Category added");
          }}
        >
          Add
        </Button>
      </div>
    </div>
  );
}

function ConfigPanel() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Organization name" value="Evangelistic Association of the East" />
      <Field label="Support email" value="support@eae.org" />
      <Field label="Default region" value="Central Kerala" />
      <Field label="Membership year" value="2026" />
    </div>
  );
}

function RulesPanel() {
  return (
    <div className="space-y-3 text-sm">
      <Toggle label="Require diocese admin approval for new organizations" defaultOn />
      <Toggle label="Require org admin approval for new memberships" defaultOn />
      <Toggle label="Auto-expire memberships after 365 days" defaultOn />
      <Toggle label="Allow members to belong to multiple organizations" defaultOn />
    </div>
  );
}

function SecurityPanel() {
  return (
    <div className="space-y-3 text-sm">
      <Toggle label="Enforce strong passwords (min. 10 chars)" defaultOn />
      <Toggle label="Require 2FA for diocese admins" />
      <Toggle label="Auto-logout idle admin sessions after 30 min" defaultOn />
      <Toggle label="Lock account after 5 failed attempts" defaultOn />
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Input defaultValue={value} className="mt-1 h-9" />
    </div>
  );
}

function Toggle({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3">
      <span className="text-sm">{label}</span>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors",
          on ? "bg-primary" : "bg-muted",
        )}
        aria-pressed={on}
      >
        <span
          className={cn(
            "absolute top-0.5 size-4 rounded-full bg-background shadow transition-transform",
            on ? "translate-x-4" : "translate-x-0.5",
          )}
        />
      </button>
    </label>
  );
}
