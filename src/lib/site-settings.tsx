import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type SiteAnnouncement = {
  id: string;
  title: string;
  body: string;
};

export type SiteSettings = {
  brandName: string;
  tagline: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaLabel: string;
  contactEmail: string;
  announcements: SiteAnnouncement[];
};

const STORAGE_KEY = "leap-skills:site-settings:v1";
const CREDS_KEY = "leap-skills:admin-creds:v1";
const SESSION_KEY = "leap-skills:admin-session:v1";

export const defaultSettings: SiteSettings = {
  brandName: "Leap Skills",
  tagline: "Career Counselling",
  heroBadge: "Now accepting waitlist signups",
  heroTitle: "Learn. Build. Leap.",
  heroSubtitle:
    "Bridge the gap between learning and your career with practical projects, mentorship, and a partner network that gets you hired.",
  ctaLabel: "Join Waitlist",
  contactEmail: "hello@leapskills.com",
  announcements: [],
};

export const defaultCreds = { username: "admin", password: "leap123" };

type Ctx = {
  settings: SiteSettings;
  update: (patch: Partial<SiteSettings>) => void;
  addAnnouncement: (a: Omit<SiteAnnouncement, "id">) => void;
  removeAnnouncement: (id: string) => void;
  reset: () => void;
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

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSettings({ ...defaultSettings, ...JSON.parse(raw) });
      const c = localStorage.getItem(CREDS_KEY);
      if (c) setCreds({ ...defaultCreds, ...JSON.parse(c) });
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

  const value = useMemo<Ctx>(
    () => ({
      settings,
      update: (patch) => persist({ ...settings, ...patch }),
      addAnnouncement: (a) =>
        persist({
          ...settings,
          announcements: [...settings.announcements, { ...a, id: crypto.randomUUID() }],
        }),
      removeAnnouncement: (id) =>
        persist({ ...settings, announcements: settings.announcements.filter((x) => x.id !== id) }),
      reset: () => persist(defaultSettings),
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
    [settings, persist, isAuthed, creds],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSiteSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSiteSettings must be used inside SiteSettingsProvider");
  return ctx;
}
