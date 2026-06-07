import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandMark } from "@/components/Brand";
import { useAdminAuth, ADMIN_DEMO_CREDENTIALS } from "@/lib/admin-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/org-admin/login")({
  head: () => ({ meta: [{ title: "Org Admin — Sign in" }] }),
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("ddims_admin_user");
      if (raw) {
        const u = JSON.parse(raw);
        if (u?.role === "org") throw redirect({ to: "/org-admin" });
      }
    } catch (e) {
      if (e instanceof Error && e.name === "Redirect") throw e;
    }
  },
  component: OrgAdminLoginPage,
});

function OrgAdminLoginPage() {
  const { admin, hydrated, login } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(ADMIN_DEMO_CREDENTIALS.org.email);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hydrated && admin?.role === "org") navigate({ to: "/org-admin", replace: true });
  }, [hydrated, admin, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login("org", email, password);
      toast.success("Welcome back");
      navigate({ to: "/org-admin", replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-muted/40 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-lg">
        <div className="mb-6 flex items-center gap-3">
          <BrandMark size="sm" />
          <div>
            <p className="text-sm font-semibold text-foreground">Organization Admin</p>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Organization Console
            </p>
          </div>
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your organization and members.
        </p>

        <form onSubmit={onSubmit} className="mt-5 space-y-4">
          {error && (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10"
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10"
              autoComplete="current-password"
            />
          </div>
          <Button type="submit" disabled={loading} className="h-10 w-full">
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <div className="mt-5 rounded-md border border-dashed border-border bg-muted/40 p-3 text-[11px] text-muted-foreground">
          <p className="font-semibold uppercase tracking-wider text-foreground">Demo credentials</p>
          <p className="mt-1">Email: {ADMIN_DEMO_CREDENTIALS.org.email}</p>
          <p>Password: {ADMIN_DEMO_CREDENTIALS.org.password}</p>
        </div>
      </div>
    </div>
  );
}