import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border pt-10 text-text3">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid gap-10 pb-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent2 font-display text-sm font-bold text-white">
              L
            </div>
            <div className="font-display text-base font-bold text-foreground">Leap Skills</div>
            <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              Bridging the gap between learning and your career with practical projects, mentorship, and real partner networks.
            </p>
          </div>

          <FooterCol
            title="Learn"
            links={[
              { to: "/courses", label: "Courses" },
              { to: "/partners", label: "Partners" },
              { to: "/about", label: "About" },
            ]}
          />
          <FooterCol
            title="Support"
            links={[
              { to: "/faq", label: "FAQ" },
              { to: "/contact", label: "Contact" },
            ]}
          />
          <FooterCol
            title="Get Started"
            links={[{ to: "/", label: "Join Waitlist" }]}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border py-4">
          <span className="text-xs">© {new Date().getFullYear()} Leap Skills. All rights reserved.</span>
          <span className="text-xs text-muted-foreground">Learn. Build. Leap.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="mb-3 font-display text-sm font-semibold text-foreground">{title}</h4>
      {links.map((l) => (
        <Link
          key={l.to + l.label}
          to={l.to}
          className="mb-2 block text-sm text-text3 transition-colors hover:text-muted-foreground"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}
