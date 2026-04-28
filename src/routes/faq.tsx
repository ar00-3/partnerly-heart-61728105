import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Leap Skills" },
      { name: "description", content: "Answers to common questions about Leap Skills programs, mentorship, and career outcomes." },
      { property: "og:title", content: "FAQ — Leap Skills" },
      { property: "og:description", content: "Everything you need to know before joining Leap Skills." },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  { q: "Who is Leap Skills for?", a: "Leap Skills is for learners who want a career outcome, not just a certificate. Whether you're a student, a fresh graduate, or pivoting into tech/design/data, our programs meet you where you are." },
  { q: "Do I need prior experience?", a: "Most beginner tracks assume no prior experience. Intermediate and advanced programs list the prerequisites clearly so you can pick the right starting point." },
  { q: "How does mentorship work?", a: "You'll be matched with industry mentors who review your projects, give live feedback, and help you think like a professional — not just a learner." },
  { q: "Will I get a certificate?", a: "Yes — but more importantly, you'll graduate with a real portfolio of projects you can show employers. The portfolio is what gets you hired." },
  { q: "How does the partner network help me?", a: "Our partners include institutes, technology companies, and startup ecosystems. Top performers get introductions, interview opportunities, and project work through this network." },
  { q: "Is there a refund policy?", a: "Yes. Full details are shared during onboarding. We want learners who are committed — not stuck." },
];

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <p className="section-label">Got Questions?</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold tracking-tight">
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-md border transition-colors ${isOpen ? "border-border2" : "border-border"}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[0.93rem] font-medium text-foreground"
                >
                  <span>{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={`flex-shrink-0 text-accent2 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[0.88rem] leading-relaxed text-muted-foreground">{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
