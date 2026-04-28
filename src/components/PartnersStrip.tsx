import { partners } from "@/data/partners";

export function PartnersStrip() {
  return (
    <section className="border-y border-border py-10">
      <div className="container mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Trusted Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
          {partners.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-2 opacity-65">
              <img
                src={p.logo}
                alt={`${p.name} logo`}
                loading="lazy"
                className="h-11 w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
              <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-text3">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
