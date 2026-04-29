import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSiteSettings, defaultSettings, type CollectedEmail } from "@/lib/site-settings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LogOut, Inbox, MessageSquare, Sparkles, Settings as SettingsIcon,
  Search, Download, Trash2, Mail, User, Calendar, Megaphone,
  Instagram, Twitter, Linkedin, Youtube, Facebook,
} from "lucide-react";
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

/* ─────────────────────────── LOGIN ─────────────────────────── */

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
      setError("Invalid credentials. Please try again.");
      setPassword("");
      return;
    }
    setError("");
  };

  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 py-16">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
      >
        <div className="mb-6 flex items-center gap-3">
          <img src={logoUrl} alt="Leap Skills" className="h-11 w-11 rounded-full bg-white object-contain p-0.5 ring-1 ring-border" />
          <div>
            <div className="font-display text-base font-bold">Leap Skills Admin</div>
            <div className="text-xs text-muted-foreground">Sign in to manage your site</div>
          </div>
        </div>
        <label className="mb-3 block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            className="w-full rounded-md border border-border bg-bg2 px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
          />
        </label>
        <label className="mb-2 block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Password</span>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="current-password"
            className="w-full rounded-md border border-border bg-bg2 px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
          />
        </label>
        {error && <p className="mb-2 text-xs text-destructive">{error}</p>}
        <button
          type="submit"
          className="mt-4 w-full rounded-md bg-accent px-4 py-2.5 font-display text-sm font-semibold text-white shadow-[0_0_20px_var(--accent-glow)] transition-colors hover:bg-accent2"
        >
          Sign in
        </button>
      </form>
    </section>
  );
}

/* ─────────────────────────── ADMIN ─────────────────────────── */

function AdminPage() {
  const {
    settings, update, updateSocial, addAnnouncement, removeAnnouncement, reset,
    logout, currentUsername, updateCreds,
    emails, removeEmail, clearEmailsBySource,
  } = useSiteSettings();

  const waitlistEmails = useMemo(
    () => emails.filter((e) => e.source === "waitlist").sort((a, b) => b.at - a.at),
    [emails],
  );
  const contactMessages = useMemo(
    () => emails.filter((e) => e.source === "contact").sort((a, b) => b.at - a.at),
    [emails],
  );
  const lastSignup = waitlistEmails[0]?.at;

  return (
    <section className="container mx-auto max-w-5xl px-6 py-12">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border2 bg-accent-soft px-3 py-1 text-xs font-medium text-accent2">
            <span className="h-1.5 w-1.5 rounded-full bg-success" /> Signed in as {currentUsername}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage submissions, content, and site settings. Stored locally on this device.
          </p>
        </div>
        <AdminButton variant="ghost" onClick={logout} icon={<LogOut size={14} />}>
          Logout
        </AdminButton>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={<Inbox size={16} />} label="Waitlist" value={waitlistEmails.length} accent="accent2" />
        <StatCard icon={<MessageSquare size={16} />} label="Messages" value={contactMessages.length} accent="success" />
        <StatCard icon={<Megaphone size={16} />} label="Announcements" value={settings.announcements.length} accent="warning" />
        <StatCard
          icon={<Calendar size={16} />}
          label="Last signup"
          value={lastSignup ? relTime(lastSignup) : "—"}
          accent="accent2"
          small
        />
      </div>

      <Tabs defaultValue="waitlist" className="w-full">
        <TabsList className="mb-6 grid h-auto w-full grid-cols-2 gap-1 rounded-xl border border-border bg-bg2 p-1 sm:grid-cols-4">
          <TabsTrigger value="waitlist" className="flex items-center gap-2 rounded-lg py-2.5 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">
            <Inbox size={14} /> Waitlist
            <CountPill n={waitlistEmails.length} />
          </TabsTrigger>
          <TabsTrigger value="messages" className="flex items-center gap-2 rounded-lg py-2.5 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">
            <MessageSquare size={14} /> Messages
            <CountPill n={contactMessages.length} />
          </TabsTrigger>
          <TabsTrigger value="content" className="flex items-center gap-2 rounded-lg py-2.5 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">
            <Sparkles size={14} /> Content
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2 rounded-lg py-2.5 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">
            <SettingsIcon size={14} /> Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="waitlist">
          <WaitlistTab
            entries={waitlistEmails}
            onDelete={removeEmail}
            onClear={() => { if (confirm("Delete all waitlist signups?")) clearEmailsBySource("waitlist"); }}
          />
        </TabsContent>

        <TabsContent value="messages">
          <MessagesTab
            entries={contactMessages}
            onDelete={removeEmail}
            onClear={() => { if (confirm("Delete all contact messages?")) clearEmailsBySource("contact"); }}
          />
        </TabsContent>

        <TabsContent value="content">
          <ContentTab
            settings={settings}
            update={update}
            updateSocial={updateSocial}
            addAnnouncement={addAnnouncement}
            removeAnnouncement={removeAnnouncement}
          />
        </TabsContent>

        <TabsContent value="settings">
          <SettingsTab
            currentUsername={currentUsername}
            updateCreds={updateCreds}
            reset={reset}
          />
        </TabsContent>
      </Tabs>
    </section>
  );
}

/* ─────────────────────────── WAITLIST TAB ─────────────────────────── */

function WaitlistTab({
  entries, onDelete, onClear,
}: { entries: CollectedEmail[]; onDelete: (id: string) => void; onClear: () => void }) {
  const [q, setQ] = useState("");
  const filtered = entries.filter((e) => e.email.toLowerCase().includes(q.toLowerCase()));

  const exportCsv = () => {
    const header = "date,email\n";
    const rows = entries
      .map((e) => [new Date(e.at).toISOString(), e.email].map(csvEscape).join(","))
      .join("\n");
    download(header + rows, `leap-skills-waitlist-${Date.now()}.csv`);
  };

  return (
    <Panel
      title="Waitlist signups"
      subtitle="Emails captured from the homepage waitlist form."
      icon={<Inbox size={16} />}
      actions={
        <>
          <AdminButton variant="ghost" onClick={exportCsv} icon={<Download size={14} />} disabled={entries.length === 0}>
            Export CSV
          </AdminButton>
          <AdminButton variant="danger" onClick={onClear} icon={<Trash2 size={14} />} disabled={entries.length === 0}>
            Clear all
          </AdminButton>
        </>
      }
    >
      <SearchInput value={q} onChange={setQ} placeholder="Search by email…" />

      {entries.length === 0 ? (
        <EmptyState icon={<Inbox size={28} />} title="No signups yet" body="When someone joins the waitlist, they'll appear here." />
      ) : filtered.length === 0 ? (
        <EmptyState icon={<Search size={28} />} title="No matches" body="Try a different search term." />
      ) : (
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-bg2 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((e) => (
                <tr key={e.id} className="transition-colors hover:bg-bg2/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft text-accent2">
                        <Mail size={12} />
                      </span>
                      <span className="font-medium text-foreground">{e.email}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{relTime(e.at)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onDelete(e.id)}
                      aria-label="Delete"
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

/* ─────────────────────────── MESSAGES TAB ─────────────────────────── */

function MessagesTab({
  entries, onDelete, onClear,
}: { entries: CollectedEmail[]; onDelete: (id: string) => void; onClear: () => void }) {
  const [q, setQ] = useState("");
  const filtered = entries.filter((e) => {
    const hay = `${e.email} ${e.name ?? ""} ${e.message ?? ""} ${e.topic ?? ""}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  });

  const exportCsv = () => {
    const header = "date,name,email,topic,message\n";
    const rows = entries
      .map((e) =>
        [
          new Date(e.at).toISOString(),
          e.name ?? "",
          e.email,
          e.topic ?? "",
          (e.message ?? "").replace(/\n/g, " "),
        ].map(csvEscape).join(","),
      )
      .join("\n");
    download(header + rows, `leap-skills-messages-${Date.now()}.csv`);
  };

  return (
    <Panel
      title="Contact messages"
      subtitle="Submissions from the Contact page."
      icon={<MessageSquare size={16} />}
      actions={
        <>
          <AdminButton variant="ghost" onClick={exportCsv} icon={<Download size={14} />} disabled={entries.length === 0}>
            Export CSV
          </AdminButton>
          <AdminButton variant="danger" onClick={onClear} icon={<Trash2 size={14} />} disabled={entries.length === 0}>
            Clear all
          </AdminButton>
        </>
      }
    >
      <SearchInput value={q} onChange={setQ} placeholder="Search messages…" />

      {entries.length === 0 ? (
        <EmptyState icon={<MessageSquare size={28} />} title="No messages yet" body="Submissions from the Contact form will appear here." />
      ) : filtered.length === 0 ? (
        <EmptyState icon={<Search size={28} />} title="No matches" body="Try a different search term." />
      ) : (
        <div className="space-y-3">
          {filtered.map((e) => (
            <article key={e.id} className="rounded-lg border border-border bg-bg2/40 p-4 transition-colors hover:border-border2">
              <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-success/10 text-success">
                    <User size={14} />
                  </span>
                  <div>
                    <div className="font-display text-sm font-semibold text-foreground">
                      {e.name || "Anonymous"}
                    </div>
                    <a href={`mailto:${e.email}`} className="text-xs text-accent2 hover:underline">
                      {e.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {e.topic && (
                    <span className="rounded-full border border-border bg-bg3 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {e.topic}
                    </span>
                  )}
                  <span className="text-[11px] text-muted-foreground">{relTime(e.at)}</span>
                  <button
                    onClick={() => onDelete(e.id)}
                    aria-label="Delete"
                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </header>
              {e.message && (
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{e.message}</p>
              )}
            </article>
          ))}
        </div>
      )}
    </Panel>
  );
}

/* ─────────────────────────── CONTENT TAB ─────────────────────────── */

function ContentTab({
  settings, update, updateSocial, addAnnouncement, removeAnnouncement,
}: {
  settings: ReturnType<typeof useSiteSettings>["settings"];
  update: ReturnType<typeof useSiteSettings>["update"];
  updateSocial: ReturnType<typeof useSiteSettings>["updateSocial"];
  addAnnouncement: ReturnType<typeof useSiteSettings>["addAnnouncement"];
  removeAnnouncement: ReturnType<typeof useSiteSettings>["removeAnnouncement"];
}) {
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);
  const flash = () => { setSavedFlash(true); setTimeout(() => setSavedFlash(false), 1200); };

  const socials: [keyof typeof settings.social, string, React.ReactNode][] = [
    ["instagram", "Instagram", <Instagram key="ig" size={14} />],
    ["twitter", "Twitter / X", <Twitter key="tw" size={14} />],
    ["linkedin", "LinkedIn", <Linkedin key="li" size={14} />],
    ["youtube", "YouTube", <Youtube key="yt" size={14} />],
    ["facebook", "Facebook", <Facebook key="fb" size={14} />],
  ];

  return (
    <div className="space-y-6">
      {savedFlash && (
        <div className="fixed bottom-6 right-6 z-50 rounded-lg border border-success/40 bg-success/10 px-4 py-2 text-xs font-medium text-success shadow-lg">
          ✓ Saved
        </div>
      )}

      <Panel title="Branding" subtitle="Your brand identity across the site." icon={<Sparkles size={16} />}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Brand name" value={settings.brandName} onChange={(v) => { update({ brandName: v }); flash(); }} />
          <Field label="Tagline" value={settings.tagline} onChange={(v) => { update({ tagline: v }); flash(); }} />
          <Field label="CTA button label" value={settings.ctaLabel} onChange={(v) => { update({ ctaLabel: v }); flash(); }} />
          <Field label="Contact email" value={settings.contactEmail} onChange={(v) => { update({ contactEmail: v }); flash(); }} />
        </div>
      </Panel>

      <Panel title="Hero section" subtitle="The above-the-fold copy on the homepage." icon={<Sparkles size={16} />}>
        <Field label="Hero badge" value={settings.heroBadge} onChange={(v) => { update({ heroBadge: v }); flash(); }} />
        <Field label="Hero title" value={settings.heroTitle} onChange={(v) => { update({ heroTitle: v }); flash(); }} />
        <Field label="Hero subtitle" value={settings.heroSubtitle} onChange={(v) => { update({ heroSubtitle: v }); flash(); }} textarea />
      </Panel>

      <Panel title="Social handles" subtitle="Used in the footer link icons." icon={<Instagram size={16} />}>
        <div className="grid gap-4 sm:grid-cols-2">
          {socials.map(([key, label, icon]) => (
            <Field
              key={key}
              label={label}
              icon={icon}
              value={settings.social[key]}
              onChange={(v) => { updateSocial({ [key]: v }); flash(); }}
            />
          ))}
        </div>
      </Panel>

      <Panel title="Announcements" subtitle="Optional notices you can publish." icon={<Megaphone size={16} />}>
        {settings.announcements.length === 0 ? (
          <p className="text-sm text-muted-foreground">No announcements yet.</p>
        ) : (
          <div className="space-y-2">
            {settings.announcements.map((a) => (
              <div key={a.id} className="flex items-start justify-between gap-3 rounded-md border border-border bg-bg2 p-3">
                <div>
                  <div className="font-display text-sm font-semibold text-foreground">{a.title}</div>
                  {a.body && <div className="text-sm text-muted-foreground">{a.body}</div>}
                </div>
                <button
                  onClick={() => removeAnnouncement(a.id)}
                  aria-label="Remove"
                  className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="mt-4 space-y-2 border-t border-border pt-4">
          <input
            value={annTitle}
            onChange={(e) => setAnnTitle(e.target.value)}
            maxLength={120}
            placeholder="Announcement title"
            className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
          />
          <textarea
            value={annBody}
            onChange={(e) => setAnnBody(e.target.value)}
            maxLength={500}
            placeholder="Announcement body (optional)"
            rows={2}
            className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
          />
          <AdminButton
            variant="primary"
            onClick={() => {
              if (!annTitle.trim()) return;
              addAnnouncement({ title: annTitle.trim(), body: annBody.trim() });
              setAnnTitle("");
              setAnnBody("");
              flash();
            }}
          >
            Add announcement
          </AdminButton>
        </div>
      </Panel>
    </div>
  );
}

/* ─────────────────────────── SETTINGS TAB ─────────────────────────── */

function SettingsTab({
  currentUsername, updateCreds, reset,
}: {
  currentUsername: string;
  updateCreds: ReturnType<typeof useSiteSettings>["updateCreds"];
  reset: ReturnType<typeof useSiteSettings>["reset"];
}) {
  const [newUser, setNewUser] = useState(currentUsername);
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const submit = () => {
    const u = newUser.trim();
    if (!u) return setMsg({ type: "err", text: "Username cannot be empty." });
    if (newPass && newPass.length < 4) return setMsg({ type: "err", text: "Password must be at least 4 characters." });
    if (newPass && newPass !== confirmPass) return setMsg({ type: "err", text: "Passwords don't match." });
    updateCreds({ username: u, password: newPass || "" });
    setMsg({ type: "ok", text: "Credentials updated." });
    setNewPass("");
    setConfirmPass("");
    setTimeout(() => setMsg(null), 2500);
  };

  return (
    <div className="space-y-6">
      <Panel title="Admin credentials" subtitle="Used to sign in to this admin panel." icon={<SettingsIcon size={16} />}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Username" value={newUser} onChange={setNewUser} />
          <Field label="New password" value={newPass} onChange={setNewPass} type="password" placeholder="Leave blank to keep current" />
          <Field label="Confirm new password" value={confirmPass} onChange={setConfirmPass} type="password" />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <AdminButton variant="primary" onClick={submit}>Update credentials</AdminButton>
          {msg && (
            <span className={`text-xs ${msg.type === "ok" ? "text-success" : "text-destructive"}`}>
              {msg.text}
            </span>
          )}
        </div>
      </Panel>

      <Panel title="Danger zone" subtitle="Reset all site content to defaults. Submissions are kept." icon={<Trash2 size={16} />}>
        <AdminButton
          variant="danger"
          onClick={() => { if (confirm("Reset all site settings to defaults?")) reset(); }}
        >
          Reset to defaults
        </AdminButton>
      </Panel>
    </div>
  );
}

/* ─────────────────────────── PRIMITIVES ─────────────────────────── */

function StatCard({
  icon, label, value, accent, small,
}: { icon: React.ReactNode; label: string; value: number | string; accent: "accent2" | "success" | "warning"; small?: boolean }) {
  const tones: Record<string, string> = {
    accent2: "text-accent2 bg-accent-soft",
    success: "text-success bg-success/10",
    warning: "text-warning bg-warning/10",
  };
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className={`flex h-7 w-7 items-center justify-center rounded-md ${tones[accent]}`}>{icon}</span>
      </div>
      <div className={`mt-2 font-display font-bold text-foreground ${small ? "text-base" : "text-2xl"}`}>{value}</div>
    </div>
  );
}

function Panel({
  title, subtitle, icon, actions, children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div className="flex items-start gap-3">
          {icon && (
            <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-md border border-border bg-accent-soft text-accent2">
              {icon}
            </span>
          )}
          <div>
            <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </header>
      <div className="space-y-4 p-5">{children}</div>
    </section>
  );
}

function CountPill({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <span className="ml-1 rounded-full bg-accent-soft px-1.5 py-0.5 text-[10px] font-semibold text-accent2">
      {n}
    </span>
  );
}

function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="relative">
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-bg2 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
      />
    </div>
  );
}

function EmptyState({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-bg2/40 px-6 py-12 text-center">
      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent2">{icon}</span>
      <p className="font-display text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">{body}</p>
    </div>
  );
}

function AdminButton({
  variant = "primary", onClick, icon, children, disabled,
}: {
  variant?: "primary" | "ghost" | "danger";
  onClick?: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const styles = {
    primary: "bg-accent text-white hover:bg-accent2 shadow-[0_0_18px_var(--accent-glow)]",
    ghost: "border border-border text-muted-foreground hover:bg-accent-soft hover:text-foreground",
    danger: "border border-destructive/40 text-destructive hover:bg-destructive/10",
  }[variant];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${styles}`}
    >
      {icon}
      {children}
    </button>
  );
}

function Field({
  label, value, onChange, textarea, type = "text", placeholder, icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  type?: string;
  placeholder?: string;
  icon?: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {icon} {label}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          placeholder={placeholder}
          className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
        />
      )}
    </label>
  );
}

/* ─────────────────────────── HELPERS ─────────────────────────── */

function csvEscape(v: unknown) {
  return `"${String(v).replace(/"/g, '""')}"`;
}

function download(text: string, filename: string) {
  const blob = new Blob([text], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function relTime(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(ts).toLocaleDateString();
}

// Keep export reference so unused import warnings don't appear if defaults change
void defaultSettings;
