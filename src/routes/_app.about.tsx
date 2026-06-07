import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { BrandMark } from "@/components/Brand";

export const Route = createFileRoute("/_app/about")({
  head: () => ({
    meta: [
      { title: "About — EAE" },
      {
        name: "description",
        content:
          "About the Evangelistic Association of the East (EAE), founded 1924 in Perumbavoor, Kerala.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <PageHeader title="About EAE" back="/home" />
      <div className="space-y-5 px-4 py-5">
        <section className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground">
          <div className="flex items-start gap-4">
            <BrandMark size="lg" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">
                ♰ Arise, Shine! ♰
              </p>
              <h2 className="mt-1 text-xl font-semibold">Evangelistic Association of the East</h2>
              <p className="mt-1 text-xs opacity-90">Since 1924 · Perumbavoor, Kerala</p>
            </div>
          </div>
        </section>

        <Section title="Our Story">
          The Evangelistic Association of the East (EAE) is an NGO headquartered in Perumbavoor,
          Kerala, founded in 1924 by{" "}
          <span className="font-medium text-foreground">
            Malphono Nasiho Very Rev. Cor-Episcopo Geevarghese Athunkal
          </span>
          . It is the first missionary association of the Syriac Orthodox Church in India, dedicated
          to social work, education, and spirituality — under the Holy Apostolic See of Antioch
          &amp; All the East.
        </Section>

        <Section title="Mission">
          Carry forward the Gospel through service — uplifting communities through welfare homes,
          parishes, schools, mission centers, and charity programs across Kerala and beyond.
        </Section>

        <Section title="Leadership">
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <span className="font-medium text-foreground">Supreme Patron:</span> H.H. Moran Mor
              Ignatius Aphrem II
            </li>
            <li>
              <span className="font-medium text-foreground">President:</span> H.E. Mor Chrysostomos
              Markose Metropolitan
            </li>
            <li>
              <span className="font-medium text-foreground">Founder:</span> Cor-Episcopo Geevarghese
              Athunkal
            </li>
          </ul>
        </Section>

        <Section title="What we do">
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {[
              "Welfare Homes",
              "Archdiocese",
              "Education",
              "Mission",
              "Parishes",
              "Clergy",
              "Charity & Health",
              "Women Empowerment",
            ].map((c) => (
              <span
                key={c}
                className="rounded-md border border-border bg-accent/40 px-2.5 py-2 text-center font-medium text-accent-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}
