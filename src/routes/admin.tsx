import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSiteSettings, defaultSettings } from "@/lib/site-settings";
import logoUrl from "@/assets/leap-skills-logo.jpg";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Leap Skills" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminGate,
});

function AdminGate() {
  const { isAuthed } = useSiteSettings();
  return isAuthed ? <AdminPage /> : <LoginPage />;
}

function LoginPage() {
  const { login } = useSiteSettings();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Username and password are required.");
      return;
    }
    if (!login(username, password)) {
      setError("❌ Invalid credentials. Please try again.");
      setPassword("");
      return;
    }
    setError("");
  };

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-xl border border-border bg-card p-8 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
      >
        <div className="mb-6 flex items-center gap-3">
          <img src={logoUrl} alt="Leap Skills" className="h-10 w-10 rounded-full bg-white object-contain p-0.5" />
          <span className="font-display text-base font-bold">Leap Skills Admin</span>
        </div>
        <label className="mb-3 block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            placeholder="admin"
            className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </label>
        <label className="mb-2 block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Password</span>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </label>
        {error && <p className="mb-2 text-xs text-destructive">{error}</p>}
        <button
          type="submit"
          className="mt-3 w-full rounded-md bg-accent px-4 py-2.5 font-display text-sm font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] hover:bg-accent2"
        >
          Sign in
        </button>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          Default: <code className="text-accent2">admin</code> / <code className="text-accent2">leap123</code>
        </p>
      </form>
    </section>
  );
}

function AdminPage() {
  const {
    settings, update, updateSocial, addAnnouncement, removeAnnouncement, reset,
    logout, currentUsername, updateCreds,
    emails, removeEmail, clearEmails,
  } = useSiteSettings();
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [newUser, setNewUser] = useState(currentUsername);
  const [newPass, setNewPass] = useState("");
  const [credMsg, setCredMsg] = useState("");

  const flash = () => {
    setSavedAt(Date.now());
    setTimeout(() => setSavedAt(null), 1500);
  };

  const exportEmailsCsv = () => {
    const header = "date,source,name,email,topic,message\n";
    const rows = emails
      .map((e) => [
        new Date(e.at).toISOString(),
        e.source,
        e.name ?? "",
        e.email,
        e.topic ?? "",
        (e.message ?? "").replace(/\n/g, " "),
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leap-skills-emails-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="container mx-auto max-w-3xl px-6 py-16">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full border border-border2 bg-accent-soft px-3 py-1 text-xs font-medium text-accent2">
            Signed in as {currentUsername} · local admin
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Site Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Edit site content below. Changes are stored on this device only (localStorage) and apply instantly across the site.
          </p>
        </div>
        <button
          onClick={logout}
          className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent-soft hover:text-foreground"
        >
          🔓 Logout
        </button>
      </div>

      <div className="space-y-6">
        <Card title="Branding">
          <Field label="Brand name" value={settings.brandName} onChange={(v) => { update({ brandName: v }); flash(); }} />
          <Field label="Tagline" value={settings.tagline} onChange={(v) => { update({ tagline: v }); flash(); }} />
          <Field label="CTA button label" value={settings.ctaLabel} onChange={(v) => { update({ ctaLabel: v }); flash(); }} />
        </Card>

        <Card title="Hero section">
          <Field label="Hero badge" value={settings.heroBadge} onChange={(v) => { update({ heroBadge: v }); flash(); }} />
          <Field label="Hero title" value={settings.heroTitle} onChange={(v) => { update({ heroTitle: v }); flash(); }} />
          <Field label="Hero subtitle" value={settings.heroSubtitle} onChange={(v) => { update({ heroSubtitle: v }); flash(); }} textarea />
        </Card>

        <Card title="Contact">
          <Field label="Contact email" value={settings.contactEmail} onChange={(v) => { update({ contactEmail: v }); flash(); }} />
        </Card>

        <Card title="Social media handles">
          <Field label="Instagram username" value={settings.social.instagram} onChange={(v) => { updateSocial({ instagram: v }); flash(); }} />
          <Field label="Twitter / X handle" value={settings.social.twitter} onChange={(v) => { updateSocial({ twitter: v }); flash(); }} />
          <Field label="LinkedIn slug" value={settings.social.linkedin} onChange={(v) => { updateSocial({ linkedin: v }); flash(); }} />
          <Field label="YouTube handle" value={settings.social.youtube} onChange={(v) => { updateSocial({ youtube: v }); flash(); }} />
          <Field label="Facebook page" value={settings.social.facebook} onChange={(v) => { updateSocial({ facebook: v }); flash(); }} />
        </Card>

        <Card title={`Collected emails (${emails.length})`}>
          <div className="mb-3 flex flex-wrap gap-2">
            <button
              onClick={exportEmailsCsv}
              disabled={emails.length === 0}
              className="rounded-md border border-border2 px-3 py-1.5 text-xs font-medium text-accent2 hover:bg-accent-soft disabled:opacity-40"
            >
              ⬇ Export CSV
            </button>
            <button
              onClick={() => { if (confirm("Delete all collected emails?")) clearEmails(); }}
              disabled={emails.length === 0}
              className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent-soft disabled:opacity-40"
            >
              Clear all
            </button>
          </div>
          {emails.length === 0 ? (
            <p className="text-sm text-muted-foreground">No emails collected yet. Submissions from the Contact form land here.</p>
          ) : (
            <ul className="space-y-2">
              {emails.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-3 rounded-md border border-border bg-bg2 p-3">
                  <div className="min-w-0">
                    <div className="font-display text-sm font-semibold text-foreground">
                      {e.name || "Anonymous"} · <span className="text-accent2">{e.email}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(e.at).toLocaleString()} · {e.source} · {e.topic || "—"}
                    </div>
                    {e.message && <div className="mt-1 truncate text-sm text-muted-foreground">{e.message}</div>}
                  </div>
                  <button
                    onClick={() => removeEmail(e.id)}
                    className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-accent-soft"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Admin credentials">
          <Field label="Username" value={newUser} onChange={setNewUser} />
          <Field label="New password (leave blank to keep current)" value={newPass} onChange={setNewPass} />
          <button
            onClick={() => {
              const u = newUser.trim();
              if (!u) { setCredMsg("Username cannot be empty."); return; }
              if (newPass && newPass.length < 4) { setCredMsg("Password must be at least 4 characters."); return; }
              updateCreds({ username: u, password: newPass || (prompt("Re-enter current password to confirm username change") ?? "") });
              setCredMsg("✓ Credentials updated. Use them next sign-in.");
              setNewPass("");
              setTimeout(() => setCredMsg(""), 2500);
            }}
            className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] hover:bg-accent2"
          >
            Update credentials
          </button>
          {credMsg && <p className="text-xs text-muted-foreground">{credMsg}</p>}
        </Card>

        <Card title="Announcements">
          <div className="space-y-2">
            {settings.announcements.length === 0 && (
              <p className="text-sm text-muted-foreground">No announcements yet.</p>
            )}
            {settings.announcements.map((a) => (
              <div key={a.id} className="flex items-start justify-between gap-3 rounded-md border border-border bg-bg2 p-3">
                <div>
                  <div className="font-display text-sm font-semibold text-foreground">{a.title}</div>
                  <div className="text-sm text-muted-foreground">{a.body}</div>
                </div>
                <button
                  onClick={() => removeAnnouncement(a.id)}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-accent-soft"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-border pt-4">
            <input
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Announcement title"
              className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <textarea
              value={annBody}
              onChange={(e) => setAnnBody(e.target.value)}
              placeholder="Announcement body"
              rows={2}
              className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              onClick={() => {
                if (!annTitle.trim()) return;
                addAnnouncement({ title: annTitle.trim(), body: annBody.trim() });
                setAnnTitle("");
                setAnnBody("");
                flash();
              }}
              className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] hover:bg-accent2"
            >
              Add announcement
            </button>
          </div>
        </Card>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            {savedAt ? "✓ Saved" : `Defaults: ${defaultSettings.brandName}`}
          </span>
          <button
            onClick={() => { if (confirm("Reset all site settings to defaults?")) reset(); }}
            className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent-soft hover:text-foreground"
          >
            Reset to defaults
          </button>
        </div>
      </div>
    </section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-bg2/50 p-5">
      <h2 className="mb-4 font-display text-base font-semibold text-foreground">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        />
      )}
    </label>
  );
}
