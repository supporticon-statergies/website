import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

const COOKIE_CONSENT_KEY = "supporticon_cookie_consent";
const COOKIE_VISITOR_KEY = "supporticon_cookie_visitor_id";
export const OPEN_COOKIE_SETTINGS_EVENT = "supporticon-open-cookie-settings";

type CookiePreferences = {
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
};

const getVisitorId = () => {
  const existing = localStorage.getItem(COOKIE_VISITOR_KEY);
  if (existing) return existing;

  const visitorId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  localStorage.setItem(COOKIE_VISITOR_KEY, visitorId);
  return visitorId;
};

export const CookieConsentBanner = () => {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    functional: false,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    let savedPreferences: string | null = null;

    try {
      savedPreferences = localStorage.getItem(COOKIE_CONSENT_KEY);
    } catch {
      setVisible(true);
      return;
    }

    if (!savedPreferences) {
      setVisible(true);
      return;
    }

    try {
      const saved = JSON.parse(savedPreferences);
      if (typeof saved !== "object" || saved === null) {
        setVisible(true);
        return;
      }

      setPreferences({
        essential: true,
        functional: saved.functional === true,
        analytics: saved.analytics === true,
        marketing: saved.marketing === true,
      });
      setVisible(false);
    } catch {
      setVisible(true);
    }

    const openCookieSettings = () => {
      try {
        const savedPreferences = localStorage.getItem(COOKIE_CONSENT_KEY);
        if (savedPreferences) {
          const saved = JSON.parse(savedPreferences);
          setPreferences({
            essential: true,
            functional: saved.functional === true,
            analytics: saved.analytics === true,
            marketing: saved.marketing === true,
          });
        }
      } catch {
        // Keep the default preferences if saved preferences cannot be read.
      }

      setVisible(false);
      setSettingsOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openCookieSettings);
    return () =>
      window.removeEventListener(
        OPEN_COOKIE_SETTINGS_EVENT,
        openCookieSettings,
      );
  }, []);

  const savePreferences = (nextPreferences: CookiePreferences) => {
    let visitorId = "";
    try {
      visitorId = getVisitorId();
    } catch {
      visitorId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    try {
      localStorage.setItem(
        COOKIE_CONSENT_KEY,
        JSON.stringify({
          essential: true,
          functional: nextPreferences.functional,
          analytics: nextPreferences.analytics,
          marketing: nextPreferences.marketing,
          updatedAt: new Date().toISOString(),
        }),
      );
      setPreferences(nextPreferences);
      setSettingsOpen(false);
      setVisible(false);

      void fetch("/save-cookie-preferences.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          visitorId,
          essential: true,
          functional: nextPreferences.functional,
          analytics: nextPreferences.analytics,
          marketing: nextPreferences.marketing,
        }),
        keepalive: true,
      }).catch(() => {
        // The preference remains available in local storage for the visitor.
      });
    } catch {
      setVisible(true);
      setSettingsOpen(false);
    }
  };

  const closeCookieSettings = () => {
    setSettingsOpen(false);
    try {
      setVisible(localStorage.getItem(COOKIE_CONSENT_KEY) === null);
    } catch {
      setVisible(true);
    }
  };

  if (!visible && !settingsOpen) return null;

  return (
    <>
      {visible && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[99990] px-3 pb-3 text-slate-950 md:px-6 md:pb-5"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_-12px_40px_rgba(15,23,42,0.14)]">
            <div className="h-1 w-full bg-gradient-to-r from-[#93D152] via-emerald-400 to-slate-900" />
            <div className="flex flex-col gap-5 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-7 md:py-6">
              <div className="max-w-4xl">
                <h2 className="mb-2 text-lg font-bold tracking-tight text-slate-950">
                  Your privacy choices
                </h2>
                <p className="text-sm leading-6 text-slate-600 md:text-[15px]">
                  We use cookies to improve navigation, personalize content,
                  understand website usage and measure marketing effectiveness.
                  Review our{" "}
                  <Link
                    to="/legal?section=privacy"
                    className="font-semibold text-slate-950 underline decoration-slate-400 underline-offset-4 transition-colors hover:text-primary"
                  >
                    Privacy Policy
                  </Link>
                  {" "}and{" "}
                  <Link
                    to="/legal?section=cookies"
                    className="font-semibold text-slate-950 underline decoration-slate-400 underline-offset-4 transition-colors hover:text-primary"
                  >
                    Cookie Policy
                  </Link>
                  {" "}before choosing.
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() =>
                    savePreferences({
                      essential: true,
                      functional: false,
                      analytics: false,
                      marketing: false,
                    })
                  }
                  className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition-all hover:border-slate-950 hover:bg-slate-50"
                >
                  Reject optional
                </button>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition-all hover:border-slate-950 hover:bg-slate-50"
                >
                  Cookie settings
                </button>
                <button
                  type="button"
                  onClick={() =>
                    savePreferences({
                      essential: true,
                      functional: true,
                      analytics: true,
                      marketing: true,
                    })
                  }
                  className="min-h-11 rounded-lg bg-slate-950 px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#5f8f2f]"
                >
                  Accept all
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div
          className="fixed inset-0 z-[99991] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCookieSettings();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            className="w-full max-w-lg rounded-lg bg-white p-6 text-slate-950 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 id="cookie-settings-title" className="text-xl font-bold">
                Cookie Settings
              </h2>
              <button
                type="button"
                aria-label="Close cookie settings"
                onClick={closeCookieSettings}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mb-5 text-sm leading-6 text-slate-600">
              Choose which optional cookies you allow. Essential cookies remain
              enabled to provide the website&apos;s basic functionality.
            </p>

            <div className="space-y-3">
              <label className="flex items-center justify-between rounded-md border border-slate-200 p-4">
                <span>
                  <span className="block text-sm font-semibold">
                    Strictly Necessary Cookies
                  </span>
                  <span className="text-xs text-slate-500">
                    Required for security, navigation and essential website features
                  </span>
                </span>
                <input type="checkbox" checked disabled className="h-4 w-4" />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-md border border-slate-200 p-4">
                <span>
                  <span className="block text-sm font-semibold">Functional Cookies</span>
                  <span className="text-xs text-slate-500">
                    Remembers language, display and personalized preferences
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={preferences.functional}
                  onChange={(event) =>
                    setPreferences((current) => ({
                      ...current,
                      functional: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-primary"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-md border border-slate-200 p-4">
                <span>
                  <span className="block text-sm font-semibold">
                    Analytics and Performance Cookies
                  </span>
                  <span className="text-xs text-slate-500">
                    Helps us measure website usage and improve performance
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(event) =>
                    setPreferences((current) => ({
                      ...current,
                      analytics: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-primary"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-md border border-slate-200 p-4">
                <span>
                  <span className="block text-sm font-semibold">
                    Advertising and Marketing Cookies
                  </span>
                  <span className="text-xs text-slate-500">
                    Measures campaigns and provides relevant advertisements
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(event) =>
                    setPreferences((current) => ({
                      ...current,
                      marketing: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-primary"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => savePreferences(preferences)}
              className="mt-6 min-h-12 w-full bg-slate-950 px-5 text-sm font-bold text-white transition-colors hover:bg-primary"
            >
              Save My Preferences
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsentBanner;
