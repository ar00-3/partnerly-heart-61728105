import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type SiteAnnouncement = {
  id: string;
  title: string;
  body: string;
};

export type SocialHandles = {
  instagram: string;
  twitter: string;
  linkedin: string;
  youtube: string;
  facebook: string;
};

export type CollectedEmail = {
  id: string;
  email: string;
  name?: string;
  topic?: string;
  message?: string;
  source: "contact" | "waitlist";
  at: number;
};

export type SiteSettings = {
  brandName: string;
  tagline: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaLabel: string;
  contactEmail: string;
  social: SocialHandles;
  announcements: SiteAnnouncement[];
};

const STORAGE_KEY = "leap-skills:site-settings:v2";
const CREDS_KEY = "leap-skills:admin-creds:v1";
const SESSION_KEY = "leap-skills:admin-session:v1";
const EMAILS_KEY = "leap-skills:collected-emails:v1";

export const defaultSettings: SiteSettings = {
  brandName: "Leap Skills",
  tagline: "Career Counselling",
  heroBadge: "Now accepting waitlist signups",
  heroTitle: "Learn. Build. Leap.",
  heroSubtitle:
    "Bridge the gap between learning and your career with practical projects, mentorship, and a partner network that gets you hired.",
  ctaLabel: "Join Waitlist",
  contactEmail: "hello@leapskills.com",
  social: {
    instagram: "leapskills",
    twitter: "leapskills",
    linkedin: "leapskills",
    youtube: "@leapskills",
    facebook: "leapskills",
  },
  announcements: [],
};

export const defaultCreds = { username: "admin", password: "leap123" };

type Ctx = {
  settings: SiteSettings;
  update: (patch: Partial<SiteSettings>) => void;
  updateSocial: (patch: Partial<SocialHandles>) => void;
  addAnnouncement: (a: Omit<SiteAnnouncement, "id">) => void;
  removeAnnouncement: (id: string) => void;
  reset: () => void;
  // emails
  emails: CollectedEmail[];
  addEmail: (e: Omit<CollectedEmail, "id" | "at">) => void;
  removeEmail: (id: string) => void;
  clearEmails: () => void;
  clearEmailsBySource: (source: CollectedEmail["source"]) => void;
  // auth
  isAuthed: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  updateCreds: (next: { username: string; password: string }) => void;
  currentUsername: string;
};

const SettingsContext = createContext<Ctx | null>(null);

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [creds, setCreds] = useState(defaultCreds);
  const [isAuthed, setIsAuthed] = useState(false);
  const [emails, setEmails] = useState<CollectedEmail[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setSettings({
          ...defaultSettings,
          ...parsed,
          social: { ...defaultSettings.social, ...(parsed.social ?? {}) },
        });
      }
      const c = localStorage.getItem(CREDS_KEY);
      if (c) setCreds({ ...defaultCreds, ...JSON.parse(c) });
      const e = localStorage.getItem(EMAILS_KEY);
      if (e) setEmails(JSON.parse(e));
      if (sessionStorage.getItem(SESSION_KEY) === "1") setIsAuthed(true);
    } catch {
      /* ignore */
    }
  }, []);

  const persist = useCallback((next: SiteSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const persistEmails = useCallback((next: CollectedEmail[]) => {
    setEmails(next);
    try {
      localStorage.setItem(EMAILS_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      settings,
      update: (patch) => persist({ ...settings, ...patch }),
      updateSocial: (patch) => persist({ ...settings, social: { ...settings.social, ...patch } }),
      addAnnouncement: (a) =>
        persist({
          ...settings,
          announcements: [...settings.announcements, { ...a, id: crypto.randomUUID() }],
        }),
      removeAnnouncement: (id) =>
        persist({ ...settings, announcements: settings.announcements.filter((x) => x.id !== id) }),
      reset: () => persist(defaultSettings),
      emails,
      addEmail: (e) =>
        persistEmails([{ ...e, id: crypto.randomUUID(), at: Date.now() }, ...emails]),
      removeEmail: (id) => persistEmails(emails.filter((x) => x.id !== id)),
      clearEmails: () => persistEmails([]),
      clearEmailsBySource: (source) => persistEmails(emails.filter((x) => x.source !== source)),
      isAuthed,
      currentUsername: creds.username,
      login: (username, password) => {
        if (username.trim() === creds.username && password === creds.password) {
          setIsAuthed(true);
          try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* ignore */ }
          return true;
        }
        return false;
      },
      logout: () => {
        setIsAuthed(false);
        try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
      },
      updateCreds: (next) => {
        setCreds(next);
        try { localStorage.setItem(CREDS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      },
    }),
    [settings, persist, emails, persistEmails, isAuthed, creds],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSiteSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSiteSettings must be used inside SiteSettingsProvider");
  return ctx;
}
