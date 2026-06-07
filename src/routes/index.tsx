import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { BrandMark } from "@/components/Brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DDIMS" },
      { name: "description", content: "Digital Diocese Information Management System." },
    ],
  }),
  component: SplashPage,
});

function SplashPage() {
  const { user, hydrated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      navigate({ to: user ? "/home" : "/welcome", replace: true });
    }, 700);
    return () => clearTimeout(t);
  }, [hydrated, user, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background px-6">
      <BrandMark size="lg" />
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">DDIMS</h1>
        <p className="mt-1 text-sm text-muted-foreground">Diocese Information Management</p>
      </div>
    </div>
  );
}
