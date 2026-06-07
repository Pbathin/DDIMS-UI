import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { MapPin, Users, Calendar, Building2 } from "lucide-react";
import { mockApi } from "@/lib/mock-api";
import { PageHeader } from "@/components/PageHeader";
import { CategoryIcon } from "@/components/CategoryIcon";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/organizations/$orgId")({
  head: () => ({ meta: [{ title: "Organization — DDIMS" }] }),
  component: OrgDetailPage,
});

function OrgDetailPage() {
  const { orgId } = Route.useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const {
    data: org,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["org", orgId],
    queryFn: () => mockApi.getOrganization(orgId),
  });
  const { data: memberships } = useQuery({
    queryKey: ["my-memberships"],
    queryFn: () => mockApi.listMyMemberships(),
  });
  const [submitting, setSubmitting] = useState(false);

  const existing = memberships?.find((m) => m.organizationId === orgId);

  async function onRequest() {
    setSubmitting(true);
    try {
      await mockApi.requestMembership(orgId);
      await qc.invalidateQueries({ queryKey: ["my-memberships"] });
      toast.success("Membership request submitted");
      navigate({ to: "/memberships" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Request failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader title={org?.name ?? "Organization"} back="/organizations" />
      <div className="space-y-5 px-4 py-5">
        {isLoading ? (
          <>
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
          </>
        ) : isError || !org ? (
          <EmptyState
            icon={Building2}
            title="Organization not found"
            description="The organization you're looking for doesn't exist."
          />
        ) : (
          <>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-4">
                <div className="grid size-14 place-items-center rounded-xl bg-primary/10 text-primary">
                  <CategoryIcon category={org.category} className="size-7" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-foreground">{org.name}</h2>
                  <p className="text-sm text-muted-foreground">{org.category}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
                <Row icon={MapPin}>{org.location}</Row>
                <Row icon={Users}>{org.members.toLocaleString()} members</Row>
                <Row icon={Calendar}>Established {org.establishedYear}</Row>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground">About</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {org.description}
              </p>
            </div>

            <div className="sticky bottom-24">
              <Button
                onClick={onRequest}
                disabled={submitting || !!existing}
                className="h-12 w-full rounded-[10px] text-base"
              >
                {existing
                  ? `Request ${existing.status.toLowerCase()}`
                  : submitting
                    ? "Submitting…"
                    : "Request membership"}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Row({ icon: Icon, children }: { icon: typeof MapPin; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-foreground">
      <Icon className="size-4 text-muted-foreground" />
      <span>{children}</span>
    </div>
  );
}
