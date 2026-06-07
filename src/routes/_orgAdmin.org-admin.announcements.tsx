import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Edit2, Trash2, Send } from "lucide-react";
import { AdminPageHeader } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ANNOUNCEMENTS, type Announcement } from "@/lib/admin-mock";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_orgAdmin/org-admin/announcements")({
  component: AnnouncementsPage,
});

function AnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>(ANNOUNCEMENTS);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function create() {
    if (!title.trim() || !body.trim()) {
      toast.error("Add a title and body");
      return;
    }
    const a: Announcement = {
      id: `an-${Date.now()}`,
      title,
      body,
      status: "DRAFT",
      publishedAt: null,
    };
    setItems((p) => [a, ...p]);
    setTitle("");
    setBody("");
    setShowForm(false);
    toast.success("Draft created");
  }

  function publish(id: string) {
    setItems((p) =>
      p.map((i) =>
        i.id === id ? { ...i, status: "PUBLISHED", publishedAt: new Date().toISOString() } : i,
      ),
    );
    toast.success("Announcement published");
  }

  function remove(id: string) {
    setItems((p) => p.filter((i) => i.id !== id));
    toast.success("Deleted");
  }

  return (
    <div>
      <AdminPageHeader
        title="Announcements"
        description="Share news, events and updates with your members."
        actions={
          <Button size="sm" onClick={() => setShowForm((v) => !v)}>
            <Plus className="size-4" /> {showForm ? "Cancel" : "New"}
          </Button>
        }
      />

      {showForm && (
        <section className="mb-4 space-y-3 rounded-xl border border-border bg-card p-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Announcement title"
            className="h-9"
          />
          <Textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write the announcement…"
            className="min-h-24"
          />
          <div className="flex justify-end">
            <Button size="sm" onClick={create}>
              Save as draft
            </Button>
          </div>
        </section>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((a) => (
          <article key={a.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">{a.title}</h3>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                  a.status === "PUBLISHED"
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {a.status}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {a.publishedAt
                ? `Published ${new Date(a.publishedAt).toLocaleDateString()}`
                : "Not published"}
            </p>
            <p className="mt-2 line-clamp-3 text-sm text-foreground/80">{a.body}</p>
            <div className="mt-3 flex justify-end gap-1">
              {a.status === "DRAFT" && (
                <Button variant="ghost" size="sm" onClick={() => publish(a.id)}>
                  <Send className="size-4" /> Publish
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={() => toast.info(`Edit ${a.title}`)}>
                <Edit2 className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={() => remove(a.id)}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
