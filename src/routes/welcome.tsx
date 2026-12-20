import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { BrandMark } from "@/components/Brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/welcome")({
  head: () => ({ meta: [{ title: "Welcome — EAE" }] }),
  component: WelcomePage,
});

function WelcomePage() {
  const { hydrated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && user) void navigate({ to: "/home", replace: true });
  }, [hydrated, user, navigate]);
  return (
    <div className="min-h-screen w-full bg-background lg:grid lg:grid-cols-2">
      {/* Desktop hero panel */}
      <div className="hidden lg:flex lg:flex-col lg:justify-between lg:bg-primary lg:p-12 lg:text-primary-foreground">
        <div className="flex items-center gap-3">
          <BrandMark size="sm" className="bg-primary-foreground text-primary" />
          <div className="leading-tight">
            <p className="text-lg font-semibold">EAE</p>
            <p className="text-xs text-primary-foreground/70">Since 1924</p>
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-widest text-primary-foreground/70">
            ♰ Arise, Shine! ♰
          </p>
          <h2 className="text-4xl font-semibold tracking-tight">
            Evangelistic Association of the East
          </h2>
          <p className="max-w-md text-base text-primary-foreground/80">
            Under the Holy Apostolic See of Antioch &amp; All the East — serving through Welfare
            Homes, Education, Mission and the Archdiocese.
          </p>
          <p className="max-w-md text-sm italic text-primary-foreground/70">
            "Arise, shine; For your light has come, and the glory of the Lord is risen upon you." —
            Isaiah 60:01
          </p>
        </div>
        <p className="text-xs text-primary-foreground/60">
          © EAE — Headquartered in Perumbavoor, Kerala
        </p>
      </div>

      {/* Mobile + desktop right panel */}
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background px-6 py-10 lg:max-w-lg lg:justify-center lg:py-12">
        <div className="flex flex-1 flex-col items-center justify-center text-center lg:flex-none lg:items-start lg:text-left">
          <BrandMark size="lg" className="lg:hidden" />
          <p className="mt-4 text-xs uppercase tracking-widest text-primary lg:mt-0">
            ♰ Arise, Shine! ♰
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Welcome to EAE
          </h1>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground lg:text-base">
            The Evangelistic Association of the East — connect with our welfare homes, parishes,
            schools and mission centers since 1924.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:mt-8">
          <Button asChild size="lg" className="h-12 rounded-[10px] text-base">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-[10px] text-base">
            <Link to="/signup">Create an account</Link>
          </Button>
          <Link
            to="/login"
            className="mt-2 text-center text-sm text-muted-foreground hover:text-foreground lg:text-left"
          >
            Sign in to browse organizations
          </Link>
          <div className="mt-4 flex items-center justify-center gap-3 text-xs text-muted-foreground lg:justify-start">
            <Link to="/admin/login" className="hover:text-foreground">
              EAE Admin
            </Link>
            <span aria-hidden>·</span>
            <Link to="/org-admin/login" className="hover:text-foreground">
              Organization Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
