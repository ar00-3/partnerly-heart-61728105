import { createFileRoute } from "@tanstack/react-router";
import { partners } from "@/data/partners";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Our Partners — Leap Skills" },
      { name: "description", content: "Meet the institutes, companies and communities partnering with Leap Skills to bridge learning and careers." },
      { property: "og:title", content: "Partners — Leap Skills" },
      { property: "og:description", content: "The organizations powering our learners' journey from skills to careers." },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="section-label">Our Network</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold tracking-tight">
            Meet our <span className="gradient-text">Partners</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            We collaborate with institutes, companies and communities that share our mission: turning learners into capable, hired professionals.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <div key={p.name} className="surface-card flex flex-col">
              <div className="flex h-[160px] items-center justify-center border-b border-border bg-white p-6">
                <img src={p.logo} alt={`${p.name} logo`} className="max-h-[110px] w-auto object-contain" loading="lazy" />
              </div>
              <div className="p-6">
                <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-accent2">
                  {p.type}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold">{p.name}</h3>
                <p className="mt-2 text-[0.87rem] leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground">Interested in partnering with us?</p>
          <a
            href="/contact"
            className="mt-4 inline-flex items-center rounded-md border border-border2 px-5 py-2.5 font-display text-sm font-semibold text-accent2 transition-colors hover:bg-accent-soft"
          >
            Get in touch →
          </a>
        </div>
      </div>
    </section>
  );
}
