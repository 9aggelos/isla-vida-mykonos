import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/**
 * Cookie banner with Google Consent Mode v2.
 * Google tags start with everything "denied" (set in __root.tsx before Tag Manager loads).
 * This banner updates consent when the visitor chooses, and remembers the choice.
 * The "Cookie settings" link in the footer reopens it.
 */

export const CONSENT_KEY = "iv-consent";
const OPEN_EVENT = "iv-open-cookie-settings";

type Choice = { analytics: boolean; marketing: boolean; date: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as Choice) : null;
  } catch {
    return null;
  }
}

function applyChoice(choice: Choice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
  } catch {
    // Storage blocked: the choice still applies for this visit.
  }
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  gtag("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
  });
  window.dataLayer.push({ event: "consent_update", analytics: choice.analytics, marketing: choice.marketing });
}

/**
 * The banner opens by itself only for visitors whose device is set to a European time zone
 * (EU/EEA, UK, Switzerland and neighbours). Google applies the matching consent defaults by
 * the visitor's location, set in __root.tsx. Everyone can open it from "Cookie settings".
 */
function needsConsentPrompt(): boolean {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return (
      zone.startsWith("Europe/") ||
      ["Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Reykjavik", "Atlantic/Faroe", "Arctic/Longyearbyen"].includes(zone)
    );
  } catch {
    return true;
  }
}

/** Reopens the banner, e.g. from the footer. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    if (!saved) {
      if (needsConsentPrompt()) setOpen(true);
    }
    else {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
    }
    const reopen = () => {
      const current = readChoice();
      if (current) {
        setAnalytics(current.analytics);
        setMarketing(current.marketing);
      }
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const save = (a: boolean, m: boolean) => {
    applyChoice({ analytics: a, marketing: m, date: new Date().toISOString() });
    setOpen(false);
    setDetails(false);
  };

  const button =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md"
    >
      <div className="rounded-2xl border border-white/10 bg-navy p-5 text-white shadow-2xl sm:p-6">
        <p className="flex items-center gap-3 font-display text-xl font-semibold">
          <span aria-hidden="true" className="block h-0.5 w-7 bg-[#F3C677]" />
          Your privacy
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/85">
          We use cookies to understand how guests use our site and to improve it. Essential cookies are
          always on; analytics and marketing cookies only with your consent.{" "}
          <Link to="/privacy" className="font-medium text-white underline underline-offset-4">
            Privacy & cookie policy
          </Link>
        </p>

        {details && (
          <div className="mt-4 space-y-3 rounded-xl bg-white/5 p-4 text-sm">
            <label className="flex items-start justify-between gap-4">
              <span>
                <span className="font-semibold">Essential</span>
                <span className="block text-white/70">Needed for the site to work. Always on.</span>
              </span>
              <input type="checkbox" checked disabled className="mt-1 h-5 w-5 accent-[#F3C677]" />
            </label>
            <label className="flex cursor-pointer items-start justify-between gap-4">
              <span>
                <span className="font-semibold">Analytics</span>
                <span className="block text-white/70">Anonymous visit statistics (Google Analytics).</span>
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#F3C677]"
              />
            </label>
            <label className="flex cursor-pointer items-start justify-between gap-4">
              <span>
                <span className="font-semibold">Marketing</span>
                <span className="block text-white/70">Measuring our Google ads and showing relevant offers.</span>
              </span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#F3C677]"
              />
            </label>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => save(true, true)}
            className={`${button} bg-[#F3C677] text-navy hover:bg-[#f7d697] sm:flex-1`}
          >
            Accept all
          </button>
          {details ? (
            <button
              type="button"
              onClick={() => save(analytics, marketing)}
              className={`${button} border border-white/60 text-white hover:bg-white/10 sm:flex-1`}
            >
              Save my choices
            </button>
          ) : (
            <button
              type="button"
              onClick={() => save(false, false)}
              className={`${button} border border-white/60 text-white hover:bg-white/10 sm:flex-1`}
            >
              Essential only
            </button>
          )}
        </div>
        {!details && (
          <button
            type="button"
            onClick={() => setDetails(true)}
            className="mt-3 min-h-11 w-full text-center text-sm font-medium text-white/80 underline underline-offset-4 hover:text-white"
          >
            Choose cookies
          </button>
        )}
      </div>
    </div>
  );
}
