import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/PageHeader";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — DDIMS" }] }),
  component: SignupPage,
});

function SignupPage() {
  const { signup, user, hydrated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hydrated && user) void navigate({ to: "/home", replace: true });
  }, [hydrated, user, navigate]);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hydrated || loading || user) return;
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^\d{10}$/.test(form.phone)) next.phone = "Enter a valid 10-digit phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (form.password.length < 6) next.password = "Use at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      await signup(form);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "Signup failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-background">
      <PageHeader title="Create account" back="/welcome" />
      <form onSubmit={onSubmit} className="space-y-5 px-4 py-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Join DDIMS</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your account in under a minute.
          </p>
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
          <Label htmlFor="name">Full name</Label>
          <Input
            disabled={!hydrated || loading || !!user}
            id="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="h-12 rounded-[10px]"
            placeholder="John Doe"
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            disabled={!hydrated || loading || !!user}
            id="phone"
            inputMode="numeric"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
            className="h-12 rounded-[10px]"
            placeholder="10-digit phone"
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            disabled={!hydrated || loading || !!user}
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="h-12 rounded-[10px]"
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            disabled={!hydrated || loading || !!user}
            id="password"
            type="password"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            className="h-12 rounded-[10px]"
            placeholder="Min 6 characters"
          />
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>

        <Button
          type="submit"
          disabled={!hydrated || loading || !!user}
          className="h-12 w-full rounded-[10px] text-base"
        >
          {loading ? "Creating account…" : "Create account"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
