import { partners } from "@/data/partners";

export function PartnersStrip() {
  return (
    <section className="border-y border-border py-12">
      <div className="container mx-auto max-w-6xl px-6">
        <p className="mb-8 text-center font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Trusted Partners
        </p>
        <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-2">
              <div className="flex h-20 w-full items-center justify-center rounded-lg border border-border bg-white p-3">
                <img
                  src={p.logo}
                  alt={`${p.name} logo`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="text-center font-display text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-text3">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
