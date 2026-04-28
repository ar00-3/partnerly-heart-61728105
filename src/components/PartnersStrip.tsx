import { partners } from "@/data/partners";

export function PartnersStrip() {
  return (
    <section className="border-y border-border py-10">
      <div className="container mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Trusted Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((p) => (
            <div
              key={p.name}
              className="group flex flex-col items-center gap-2 opacity-70 transition-opacity hover:opacity-100"
            >
              <div className="flex h-14 w-28 items-center justify-center overflow-hidden rounded-md bg-white/95 p-1.5">
                <img
                  src={p.logo}
                  alt={`${p.name} logo`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="font-display text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-text3">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
