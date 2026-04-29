import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Linkedin, Youtube, Facebook } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";
import logoUrl from "@/assets/leap-skills-logo.jpg";

export function SiteFooter() {
  const { settings } = useSiteSettings();
  const s = settings.social;
  const socials = [
    s.instagram && { href: `https://instagram.com/${s.instagram}`, label: "Instagram", icon: Instagram },
    s.twitter && { href: `https://x.com/${s.twitter}`, label: "Twitter", icon: Twitter },
    s.linkedin && { href: `https://linkedin.com/company/${s.linkedin}`, label: "LinkedIn", icon: Linkedin },
    s.youtube && { href: `https://youtube.com/${s.youtube}`, label: "YouTube", icon: Youtube },
    s.facebook && { href: `https://facebook.com/${s.facebook}`, label: "Facebook", icon: Facebook },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Instagram }[];

  return (
    <footer className="border-t border-border pt-10 text-text3">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid gap-10 pb-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <img
              src={logoUrl}
              alt={`${settings.brandName} logo`}
              className="mb-3 h-12 w-12 rounded-full bg-white object-contain p-0.5 ring-1 ring-border"
            />
            <div className="font-display text-base font-bold text-foreground">{settings.brandName}</div>
            <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              Bridging the gap between learning and your career with practical projects, mentorship, and real partner networks.
            </p>
            {socials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {socials.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg2 text-muted-foreground transition-colors hover:border-border2 hover:bg-accent-soft hover:text-accent2"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            )}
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
          <span className="text-xs">© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</span>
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
