import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Leap Skills" },
      { name: "description", content: "Leap Skills was built to bridge the gap between online learning and real careers — through projects, mentorship, and partnerships." },
      { property: "og:title", content: "About Leap Skills" },
      { property: "og:description", content: "Our mission, vision, and the team behind Leap Skills." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <p className="section-label">Our Story</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold tracking-tight">
            Built to bridge <span className="gradient-text">learning &amp; career</span>
          </h1>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Most online learning ends at the certificate. Ours begins there. Leap Skills is built around one
            simple idea: real skills come from real work, reviewed by real mentors, and validated by real partners
            who hire.
          </p>
          <p>
            We work with educators, communities, technology companies, and startup ecosystems to make sure every
            program ends in something tangible — a portfolio, a referral, or a foot in the door at a partner
            organization.
          </p>
          <p>
            Whether you're starting your first career or pivoting into tech, design, data, or growth — we'll meet
            you where you are and walk with you to where you want to be.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {[
            { n: "Mission", body: "Make career-ready learning accessible to everyone, anywhere." },
            { n: "Vision", body: "A generation of confident builders, hired on the strength of real work." },
            { n: "Values", body: "Practical. Honest. Mentor-led. Outcome-driven." },
          ].map((v) => (
            <div key={v.n} className="surface-card p-6 text-center">
              <h3 className="font-display text-base font-bold gradient-text">{v.n}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
