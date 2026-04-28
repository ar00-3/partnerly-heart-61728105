import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Leap Skills" },
      { name: "description", content: "Get in touch with the Leap Skills team — for learners, mentors, and partner inquiries." },
      { property: "og:title", content: "Contact Leap Skills" },
      { property: "og:description", content: "Reach out about programs, mentorship, or partnerships." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <p className="section-label">Say Hello</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold tracking-tight">
            Get in <span className="gradient-text">touch</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Questions about programs, mentorship, or partnerships? We'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <ContactCard icon={<Mail size={18} />} title="Email" body="hello@leapskills.com" />
            <ContactCard icon={<MessageCircle size={18} />} title="WhatsApp" body="+92 300 0000000" />
            <ContactCard icon={<MapPin size={18} />} title="Based in" body="South Asia · Remote-first" />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! We'll get back to you shortly.");
            }}
            className="surface-card space-y-4 p-7"
          >
            <Field label="Your name">
              <input required className="form-field" placeholder="Jane Doe" />
            </Field>
            <Field label="Email address">
              <input required type="email" className="form-field" placeholder="you@example.com" />
            </Field>
            <Field label="What can we help with?">
              <select className="form-field">
                <option>General question</option>
                <option>Program enrolment</option>
                <option>Mentorship</option>
                <option>Partnership</option>
              </select>
            </Field>
            <Field label="Message">
              <textarea required rows={5} className="form-field resize-y" placeholder="Tell us a bit more…" />
            </Field>
            <button
              type="submit"
              className="w-full rounded-md bg-accent px-5 py-3 font-display text-sm font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] transition-all hover:bg-accent2"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .form-field {
          width: 100%;
          padding: 0.7rem 1rem;
          background: var(--bg3);
          border: 1px solid var(--border);
          border-radius: 9px;
          color: var(--foreground);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          transition: border-color .2s, box-shadow .2s;
        }
        .form-field:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
        .form-field::placeholder { color: var(--text3); }
      `}</style>
    </section>
  );
}

function ContactCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="surface-card flex items-start gap-4 p-5">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md border border-border bg-accent-soft text-accent2">
        {icon}
      </div>
      <div>
        <div className="font-display text-sm font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground">{body}</div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
