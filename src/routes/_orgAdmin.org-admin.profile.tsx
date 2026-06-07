import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Upload, Eye } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAdminAuth } from "@/lib/admin-auth";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_orgAdmin/org-admin/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { admin } = useAdminAuth();
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <AdminPageHeader
        title="Organization profile"
        description="Edit your organization details, contacts and visibility."
        actions={
          <Button size="sm" onClick={() => toast.success("Profile saved")}>
            Save changes
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold">Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Organization name" defaultValue={admin?.organizationName ?? ""} />
            <Field label="Category" defaultValue="Welfare Home" />
            <Field label="Location" defaultValue="Piravom, Kerala" />
            <Field label="Established" defaultValue="1995" />
            <div className="sm:col-span-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                About
              </Label>
              <Textarea
                className="mt-1 min-h-24"
                defaultValue="A haven of compassion offering personalized care, companionship, and a family-like environment for the elderly."
              />
            </div>
          </div>

          <h2 className="mt-6 mb-4 text-sm font-semibold">Contacts</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Primary contact" defaultValue="Karunalayam Admin" />
            <Field label="Phone" defaultValue="+91 98765 43210" />
            <Field label="Email" defaultValue="contact@karunalayam.eae.org" />
            <Field label="Website" defaultValue="https://eae.org/karunalayam" />
          </div>
        </section>

        <section className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold">Logo</h2>
            <div className="mt-3 grid h-32 place-items-center rounded-lg border border-dashed border-border bg-muted/40 text-xs text-muted-foreground">
              No logo uploaded
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 w-full"
              onClick={() => toast.info("Upload logo — coming soon")}
            >
              <Upload className="size-4" /> Upload logo
            </Button>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold">Visibility</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Public organizations are discoverable on the EAE directory.
            </p>
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className={cn(
                "mt-3 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm",
                visible ? "border-emerald-500/40 bg-emerald-500/10" : "border-border bg-muted/40",
              )}
            >
              <span className="flex items-center gap-2">
                <Eye className="size-4" />
                {visible ? "Public" : "Private"}
              </span>
              <span
                className={cn("relative h-5 w-9 rounded-full", visible ? "bg-primary" : "bg-muted")}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-4 rounded-full bg-background shadow transition-transform",
                    visible ? "translate-x-4" : "translate-x-0.5",
                  )}
                />
              </span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Input defaultValue={defaultValue} className="mt-1 h-9" />
    </div>
  );
}
