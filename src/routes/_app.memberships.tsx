import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck } from "lucide-react";
import { mockApi } from "@/lib/mock-api";
import { PageHeader } from "@/components/PageHeader";
import { MembershipCard } from "@/components/MembershipCard";
import { EmptyState } from "@/components/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_app/memberships")({
  head: () => ({ meta: [{ title: "My Memberships — DDIMS" }] }),
  component: MembershipsPage,
});

function MembershipsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["my-memberships"],
    queryFn: () => mockApi.listMyMemberships(),
  });

  return (
    <div>
      <PageHeader
        title="My Memberships"
        subtitle="Track your requests and status"
        back="/profile"
      />
      <div className="px-4 py-4">
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : !data || data.length === 0 ? (
          <EmptyState
            icon={BadgeCheck}
            title="No memberships yet"
            description="Discover organizations and request to join your first community."
            action={
              <Link
                to="/organizations"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-medium text-primary-foreground"
              >
                Browse organizations
              </Link>
            }
          />
        ) : (
          <div className="space-y-3">
            {data.map((m) => (
              <MembershipCard key={m.id} membership={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
