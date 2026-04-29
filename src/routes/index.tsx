import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PartnersStrip } from "@/components/PartnersStrip";
import { ArrowRight, Check, X } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";
import { z } from "zod";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Leap Skills — Learn. Build. Leap." },
      { name: "description", content: "Practical projects, expert mentorship, and structured roadmaps to build skills employers want." },
    ],
  }),
  component: HomePage,
});

const features = [
  { icon: "📖", title: "Practical Learning", body: "Learn by building real-world projects that solve actual problems, not just theoretical exercises." },
  { icon: "💼", title: "Portfolio Building", body: "Showcase your work with a professional portfolio that demonstrates your capabilities to employers." },
  { icon: "👥", title: "Mentorship Support", body: "Get personalized guidance from industry experts who have walked the path before you." },
  { icon: "🎯", title: "Career Readiness", body: "Develop industry-relevant skills employers are actively looking for in today's market." },
  { icon: "🗺️", title: "Structured Roadmaps", body: "Follow clear, step-by-step learning paths designed to take you from beginner to professional." },
  { icon: "🚀", title: "Confidence Growth", body: "Build genuine confidence through real accomplishments and tangible skill development." },
];

const steps = [
  { n: "01", title: "Choose Your Path", body: "Pick from 10+ career-focused learning paths tailored to your goals and experience level." },
  { n: "02", title: "Learn by Doing", body: "Work through real projects with mentor guidance — no passive videos, only applied learning." },
  { n: "03", title: "Build Your Portfolio", body: "Every project becomes a portfolio piece. Graduate with proof of skills, not just a certificate." },
  { n: "04", title: "Launch Your Career", body: "Get connected to our partner network and job opportunities the moment you graduate." },
];

const featured = [
  { emoji: "💻", grad: "from-[#1a237e] to-[#283593]", badge: "Most Popular", title: "Full-Stack Web Development", body: "From HTML to React & Node.js. Build 15 production-ready projects and ship real code from week one.", tags: ["📚 15 Projects", "⏱ 12 Weeks", "🟢 Beginner"] },
  { emoji: "📊", grad: "from-[#1b5e20] to-[#2e7d32]", badge: "High Demand", title: "Data Science & Analytics", body: "Python, SQL, Pandas & data visualization. Work on real datasets that matter to real businesses.", tags: ["📚 12 Projects", "⏱ 10 Weeks", "🟡 Intermediate"] },
  { emoji: "🎨", grad: "from-[#4a148c] to-[#6a1b9a]", badge: "Creative", title: "UI/UX Design Mastery", body: "Figma, design systems, and user research. Design 8 complete products with real user testing cycles.", tags: ["📚 8 Projects", "⏱ 8 Weeks", "🟢 Beginner"] },
];

const testimonials = [
  { initial: "👩", name: "Sana R.", role: "Frontend Developer · Karachi", quote: "I went from complete beginner to landing my first dev job in 4 months. The project-based approach is what made it click for me. I had a real portfolio to show.", grad: "from-accent to-[oklch(0.7_0.18_295)]" },
  { initial: "👨", name: "Hamza A.", role: "Data Analyst · Lahore", quote: "The mentorship here is genuine. My mentor didn't just review my code — he helped me think like a professional. That mindset shift was worth more than any certificate.", grad: "from-success to-[oklch(0.78_0.15_180)]" },
  { initial: "👩", name: "Fatima K.", role: "UX Designer · Islamabad", quote: "I'd tried other platforms but always got stuck. Leap Skills' structured roadmap kept me on track and the community made me feel supported every step of the way.", grad: "from-warning to-[oklch(0.7_0.2_50)]" },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 50% -10%, var(--accent-glow), transparent), radial-gradient(ellipse 55% 45% at 78% 80%, oklch(0.7 0.18 295 / 0.07), transparent)",
          }}
        />
        <div className="hero-grid-lines pointer-events-none absolute inset-0 opacity-[0.035]" />
        <div className="container relative mx-auto max-w-3xl px-6 py-16 text-center">
          <div className="fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-border2 bg-accent-soft px-4 py-1.5 font-display text-xs font-medium text-accent2">
            <span className="pulse-dot inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-success" />
            Now accepting waitlist signups
          </div>
          <h1 className="fade-up font-display text-[clamp(2.3rem,5.2vw,4.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
            Bridge the Gap Between
            <br />
            <span className="gradient-text">Learning &amp; Career</span>
          </h1>
          <p className="fade-up delay-1 mx-auto mt-5 max-w-[560px] text-base leading-relaxed text-muted-foreground sm:text-lg">
            Practical projects. Expert mentorship. Structured roadmaps. Everything you need to build
            the skills employers actually want.
          </p>

          <div id="waitlist" className="fade-up delay-2 mx-auto mt-9 max-w-[460px]" style={{ scrollMarginTop: 90 }}>
            <WaitlistForm />
            <p className="mt-3 text-[0.76rem] text-text3">🔒 No spam. Unsubscribe anytime. Your data is safe with us.</p>
          </div>

          <div className="fade-up delay-3 mt-16 flex flex-wrap justify-center gap-x-12 gap-y-6 border-t border-border pt-10">
            {[
              ["50+", "Hands-on Projects"],
              ["20+", "Expert Mentors"],
              ["10+", "Career Paths"],
              ["95%", "Success Rate"],
            ].map(([n, l]) => (
              <div key={l} className="text-center">
                <div className="font-display text-3xl font-extrabold gradient-text">{n}</div>
                <div className="mt-0.5 text-xs text-text3">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersStrip />

      {/* FEATURES */}
      <section className="py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <SectionHead label="Why Leap Skills" titleStart="Everything you need to" titleHighlight="succeed" sub="We've designed every aspect of Leap Skills to accelerate your career growth." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.title} className={`surface-card fade-up p-7 delay-${(i % 3) + 1}`}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] border border-border bg-accent-soft text-lg">
                  {f.icon}
                </div>
                <h3 className="font-display text-[0.97rem] font-semibold">{f.title}</h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-border bg-bg2 py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <SectionHead label="The Process" titleStart="How" titleHighlight="Leap Skills" titleEnd="works" sub="Four steps from zero to career-ready. Simple, structured, effective." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n} className="surface-card p-7 text-center">
                <div
                  className="mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-full font-display text-base font-extrabold text-white"
                  style={{
                    width: 52,
                    height: 52,
                    background:
                      i === 0
                        ? "var(--accent)"
                        : i === 1
                        ? "linear-gradient(135deg, var(--accent), oklch(0.7 0.18 295))"
                        : i === 2
                        ? "linear-gradient(135deg, oklch(0.7 0.18 295), var(--success))"
                        : "var(--success)",
                    boxShadow:
                      i === 0
                        ? "0 0 22px var(--accent-glow)"
                        : i === 3
                        ? "0 0 22px oklch(0.78 0.15 165 / 0.3)"
                        : "none",
                  }}
                >
                  {s.n}
                </div>
                <h3 className="font-display text-[0.97rem] font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <SectionHead label="Featured Programs" titleStart="Start with the" titleHighlight="most in-demand" titleEnd="skills" sub="Courses designed around what employers are hiring for right now." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <div key={c.title} className="surface-card flex flex-col">
                <div className={`flex h-[150px] items-center justify-center bg-gradient-to-br text-5xl ${c.grad}`}>
                  {c.emoji}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="inline-block w-fit rounded bg-accent-soft px-2.5 py-0.5 font-display text-[0.7rem] font-semibold text-accent2">
                    {c.badge}
                  </span>
                  <h3 className="font-display text-[0.97rem] font-semibold">{c.title}</h3>
                  <p className="text-[0.84rem] leading-relaxed text-muted-foreground">{c.body}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-3 text-[0.72rem] text-text3">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded border border-border bg-bg3 px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/courses" className="inline-flex items-center gap-1.5 rounded-md border border-border2 bg-transparent px-5 py-2.5 font-display text-sm font-semibold text-accent2 transition-colors hover:bg-accent-soft">
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-y border-border bg-bg2 py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <SectionHead label="Success Stories" titleStart="What our" titleHighlight="learners say" sub="Real results from real people who made the leap." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="surface-card p-7">
                <div className="mb-4 flex items-center gap-3">
                  <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-lg ${t.grad}`}>
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-text3">{t.role}</div>
                  </div>
                </div>
                <p className="text-[0.87rem] leading-relaxed text-muted-foreground">"{t.quote}"</p>
                <div className="mt-4 text-warning">⭐⭐⭐⭐⭐</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <SectionHead label="The Difference" titleStart="Not another" titleHighlight="MOOC platform" sub="We're built differently — because traditional online learning isn't working." />
          <div className="grid gap-7 lg:grid-cols-2">
            <div className="surface-card border-destructive/60 p-7" style={{ background: "oklch(0.7 0.2 22 / 0.03)" }}>
              <h3 className="mb-5 font-display text-base font-bold text-destructive">❌ Traditional Platforms</h3>
              <div className="space-y-3">
                {[
                  "Passive video watching with no real feedback",
                  "Toy projects that don't impress any employer",
                  "Certificate mills with no career support",
                  "No community or peer accountability",
                  "Generic content not tailored to local markets",
                ].map((t) => (
                  <div key={t} className="flex items-start gap-2.5">
                    <X className="mt-0.5 flex-shrink-0 text-destructive" size={16} />
                    <p className="text-[0.87rem] text-muted-foreground">{t}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card p-7" style={{ borderColor: "var(--success)", background: "oklch(0.78 0.15 165 / 0.03)" }}>
              <h3 className="mb-5 font-display text-base font-bold text-success">✅ Leap Skills</h3>
              <div className="space-y-3">
                {[
                  "Project-based learning with real mentor reviews",
                  "Production-level projects that become portfolio pieces",
                  "Career support & direct partner network access",
                  "Cohort-based learning with accountability groups",
                  "Curriculum built for South Asian tech & business markets",
                ].map((t) => (
                  <div key={t} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 flex-shrink-0 text-success" size={16} />
                    <p className="text-[0.87rem] text-foreground">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section
        className="border-y border-border py-16"
        style={{ background: "linear-gradient(135deg, oklch(0.65 0.18 265 / 0.08), oklch(0.7 0.18 295 / 0.06))" }}
      >
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-5">
            {[
              ["50+", "Hands-on projects"],
              ["20+", "Industry mentors"],
              ["10+", "Career paths"],
              ["95%", "Career success rate"],
              ["6", "Active partners"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-4xl font-extrabold gradient-text">{n}</div>
                <div className="mt-1 text-[0.82rem] text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-border py-20" style={{ background: "var(--gradient-cta)" }}>
        <div className="container mx-auto max-w-3xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border2 bg-accent-soft px-4 py-1.5 font-display text-xs font-medium text-accent2">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-success" />
            Limited early access spots
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold tracking-tight">
            Stop watching tutorials.
            <br />
            <span className="gradient-text">Start building your career.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            Join thousands of learners who are getting career-ready with Leap Skills. Reserve your spot today — free, no credit card required.
          </p>
          <Link
            to="/"
            hash="waitlist"
            className="mt-8 inline-flex items-center gap-1.5 rounded-md bg-accent px-6 py-3 font-display text-sm font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] transition-all hover:-translate-y-0.5 hover:bg-accent2"
          >
            Reserve My Spot <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

function SectionHead({
  label,
  titleStart,
  titleHighlight,
  titleEnd,
  sub,
}: {
  label: string;
  titleStart?: string;
  titleHighlight: string;
  titleEnd?: string;
  sub?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="section-label">{label}</p>
      <h2 className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.7rem)] font-bold tracking-tight">
        {titleStart && <>{titleStart} </>}
        <span className="gradient-text">{titleHighlight}</span>
        {titleEnd && <> {titleEnd}</>}
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{sub}</p>}
    </div>
  );
}

const waitlistSchema = z.string().trim().min(1, "Email is required").max(255).email("Please enter a valid email");

function WaitlistForm() {
  const { addEmail } = useSiteSettings();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = waitlistSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid email");
      setDone(false);
      return;
    }
    setError("");
    addEmail({ email: result.data, source: "waitlist" });
    setDone(true);
    setEmail("");
  };

  return (
    <>
      <form className="flex flex-wrap gap-2.5" onSubmit={onSubmit} noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setDone(false); setError(""); }}
          placeholder="Enter your email address"
          className="min-w-[210px] flex-1 rounded-md border border-border bg-bg3 px-4 py-2.5 text-sm text-foreground transition-all placeholder:text-text3 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-soft"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-md bg-accent px-5 py-2.5 font-display text-sm font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] transition-all hover:-translate-y-0.5 hover:bg-accent2"
        >
          Join Waitlist <ArrowRight size={16} />
        </button>
      </form>
      {error && <p className="mt-2 text-left text-xs text-destructive">{error}</p>}
      {done && (
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
          <Check size={14} /> You're on the list! We'll be in touch soon.
        </div>
      )}
    </>
  );
}
