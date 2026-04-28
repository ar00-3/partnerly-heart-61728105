import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteSettingsProvider } from "@/lib/site-settings";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold gradient-text">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] transition-colors hover:bg-accent2"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Leap Skills — Learn. Build. Leap." },
      { name: "description", content: "Bridge the gap between learning and your career. Practical projects, expert mentorship, and structured roadmaps to build skills employers want." },
      { property: "og:title", content: "Leap Skills — Learn. Build. Leap." },
      { property: "og:description", content: "Bridge the gap between learning and your career. Practical projects, expert mentorship, and structured roadmaps to build skills employers want." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Leap Skills — Learn. Build. Leap." },
      { name: "twitter:description", content: "Bridge the gap between learning and your career. Practical projects, expert mentorship, and structured roadmaps to build skills employers want." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1f8a71a1-2bd7-49bd-b042-187a47dff3fe/id-preview-dd0507bc--88273d71-1f0a-4f1f-a3e3-e4e194b70c12.lovable.app-1777376393765.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1f8a71a1-2bd7-49bd-b042-187a47dff3fe/id-preview-dd0507bc--88273d71-1f0a-4f1f-a3e3-e4e194b70c12.lovable.app-1777376393765.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <SiteSettingsProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="flex-1 pt-[63px]">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </SiteSettingsProvider>
  );
}
