import { createFileRoute, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/_app")({
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem("ddims_user")) {
      throw redirect({ to: "/welcome" });
    }
  },
  component: AppShell,
});
