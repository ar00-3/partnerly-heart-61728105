## Goal

Separate the two email streams (Waitlist signups vs Contact messages) into their own inboxes and refresh the admin panel with a cleaner, more modern UI.

## What changes

### 1. Split the inboxes (data layer)

In `src/lib/site-settings.tsx`, add helpers that filter the existing `emails` array by `source`:
- `waitlistEmails` — entries where `source === "waitlist"`
- `contactMessages` — entries where `source === "contact"`

No data migration needed — the `source` field is already saved on every entry.

CSV export becomes per-list:
- Waitlist CSV columns: `date, email`
- Contact CSV columns: `date, name, email, topic, message`

Each list gets its own "Clear all" action (only deletes that source).

### 2. Admin UI redesign (`src/routes/admin.tsx`)

```text
┌─ Site Admin ─────────────────────────────── [Logout] ┐
│  Signed in as admin                                  │
│                                                      │
│  ┌──────────┬──────────┬──────────┬──────────┐       │
│  │ Waitlist │ Messages │ Branding │ Settings │       │
│  │   12     │    4     │          │          │       │
│  └──────────┴──────────┴──────────┴──────────┘       │
│                                                      │
│  ── Active tab content ──                            │
└──────────────────────────────────────────────────────┘
```

Top of page: a 4-up stat strip (Waitlist count, Messages count, Announcements, Last signup time) using existing `surface-card` styling.

Below it, a tabbed layout (using the existing shadcn `Tabs` component already in the project) with four tabs:

1. **Waitlist** — Table of email + date + delete. Bulk "Export CSV" and "Clear all" buttons. Empty state with friendly illustration text.
2. **Messages** — Card list per message: name, email pill, topic badge, full message body (expandable), submitted-at, delete. Bulk "Export CSV" and "Clear all".
3. **Branding & Content** — Existing Branding, Hero, Contact, Social handles, Announcements cards grouped here.
4. **Settings** — Admin credentials card + Reset to defaults action.

Visual polish:
- Consistent card header pattern (icon + title + count badge)
- Better spacing (use `space-y-8` between sections, `gap-4` inside cards)
- Replace plain `<button>` styles with shared `AdminButton` (primary / ghost / danger variants) so all actions look uniform
- Source badges colored: Waitlist = accent blue, Contact = success green
- Search input on Waitlist & Messages tabs to filter by email/name

### 3. Small UX touches site-wide
- Waitlist form on the homepage: success state turns into a checkmark pill instead of just text
- Contact form: success state shows the submitted email so users see it landed

## Files touched

- `src/lib/site-settings.tsx` — add filtered selectors / per-source clear
- `src/routes/admin.tsx` — full UI rewrite using `Tabs` + new sub-components (`StatCard`, `WaitlistTab`, `MessagesTab`, `ContentTab`, `SettingsTab`, `AdminButton`)
- `src/routes/index.tsx` — small polish on the `WaitlistForm` success state
- `src/routes/contact.tsx` — small polish on the success message

No new dependencies; uses `@/components/ui/tabs`, `lucide-react` icons already installed.

## Out of scope

- Server-side email storage (still localStorage-only — switching to a database needs Lovable Cloud, ask if you want that)
- Email notifications when a new submission arrives