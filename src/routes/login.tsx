import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/PageHeader";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — DDIMS" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { login, user, hydrated } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ phone?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hydrated && user) void navigate({ to: "/home", replace: true });
  }, [hydrated, user, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hydrated || loading || user) return;
    const next: typeof errors = {};
    if (!/^\d{10}$/.test(phone)) next.phone = "Enter a valid 10-digit phone number.";
    if (password.length < 6) next.password = "Password must be at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      await login(phone, password);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "Sign in failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-background">
      <PageHeader title="Sign in" back="/welcome" />
      <form onSubmit={onSubmit} className="space-y-5 px-4 py-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Welcome back</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to continue to your account.</p>
        </div>

        {errors.form && (
          <div
            role="alert"
            className="rounded-[10px] border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {errors.form}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            disabled={!hydrated || loading || !!user}
            id="phone"
            inputMode="numeric"
            placeholder="10-digit phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            className="h-12 rounded-[10px]"
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            disabled={!hydrated || loading || !!user}
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 rounded-[10px]"
          />
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>

        <Button
          type="submit"
          disabled={!hydrated || loading || !!user}
          className="h-12 w-full rounded-[10px] text-base"
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-primary hover:underline">
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
