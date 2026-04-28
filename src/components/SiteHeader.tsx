import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/partners", label: "Partners" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border backdrop-blur-xl transition-shadow ${
        scrolled ? "shadow-[0_2px_24px_rgba(0,0,0,0.45)]" : ""
      }`}
      style={{ background: "color-mix(in oklab, var(--background) 88%, transparent)" }}
    >
      <div className="container mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3.5">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-accent2/40 bg-gradient-to-br from-accent to-accent2 font-display text-sm font-bold text-white">
            L
          </div>
          <span className="font-display text-base font-bold tracking-tight">Leap Skills</span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3.5 py-1.5 font-sans text-[0.87rem] font-medium text-muted-foreground transition-colors hover:bg-accent-soft hover:text-foreground"
              activeProps={{ className: "bg-accent-soft text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            hash="waitlist"
            className="hidden rounded-md bg-accent px-4 py-2 font-display text-xs font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] transition-all hover:-translate-y-0.5 hover:bg-accent2 sm:inline-flex"
          >
            Join Waitlist
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-md p-2 text-foreground md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-bg2 md:hidden">
          <nav className="flex flex-col px-6 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent-soft hover:text-foreground"
                activeProps={{ className: "bg-accent-soft text-foreground" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
