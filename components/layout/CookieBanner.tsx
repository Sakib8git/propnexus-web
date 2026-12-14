"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cookieBanner } from "@/content/site";
import { OPEN_COOKIE_SETTINGS } from "./CookieSettingsButton";

/**
 * Cookie consent. Stores the choice in localStorage under "pn-consent":
 *   { necessary: true, analytics: boolean, marketing: boolean, date }
 * TODO(client): when analytics/ads scripts are added, load them only if the matching flag is true
 * (read it with getConsent() and listen for the "pn:consent" event).
 */
const KEY = "pn-consent";
const EVENT = "pn:consent";

type Consent = { necessary: true; analytics: boolean; marketing: boolean; date: string };

export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

function save(analytics: boolean, marketing: boolean) {
  const value: Consent = { necessary: true, analytics, marketing, date: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};

export function CookieBanner() {
  // "ssr" on the server so nothing renders until we can read localStorage
  const stored = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY),
    () => "ssr",
  );
  const [forced, setForced] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  // Footer "Cookie settings" reopens the banner with the current choice
  useEffect(() => {
    const open = () => {
      const c = getConsent();
      setAnalytics(c?.analytics ?? true);
      setMarketing(c?.marketing ?? false);
      setSettings(true);
      setForced(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
  }, []);

  const visible = stored !== "ssr" && (stored === null || forced);

  const done = (a: boolean, m: boolean) => {
    save(a, m);
    setForced(false);
    setSettings(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label={cookieBanner.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="on-dark glow-frame fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-2xl bg-ink-deep/95 p-5 text-white backdrop-blur-xl sm:bottom-6 sm:p-6"
        >
          <p className="font-display text-sm font-bold tracking-[0.12em] text-violet-glow uppercase">
            {cookieBanner.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            {cookieBanner.text}{" "}
            <Link href="/privacy-policy" className="text-violet-glow underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>

          {settings && (
            <fieldset className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
              <legend className="sr-only">Cookie categories</legend>
              <Toggle label="Necessary" hint="Required for the site to work" checked disabled />
              <Toggle
                label="Analytics"
                hint="Helps us understand how the site is used"
                checked={analytics}
                onChange={setAnalytics}
              />
              <Toggle
                label="Marketing"
                hint="Measures our ads and campaigns"
                checked={marketing}
                onChange={setMarketing}
              />
            </fieldset>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {settings ? (
              <button
                type="button"
                onClick={() => done(analytics, marketing)}
                className="flex-1 rounded-full bg-signal-violet px-5 py-3 text-sm font-semibold hover:bg-violet-hover"
              >
                Save choices
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => done(true, true)}
                  className="flex-1 rounded-full border border-violet-glow/70 px-5 py-3 text-sm font-semibold hover:border-signal-violet hover:bg-signal-violet"
                >
                  Accept all
                </button>
                <button
                  type="button"
                  onClick={() => done(false, false)}
                  className="flex-1 rounded-full border border-violet-glow/70 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  Reject all
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(true)}
                  className="px-2 text-sm font-semibold underline underline-offset-4 hover:text-violet-glow"
                >
                  Settings
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Toggle({
  label,
  hint,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label
      className={`flex items-center justify-between gap-4 ${disabled ? "opacity-60" : "cursor-pointer"}`}
    >
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-xs text-white/55">{hint}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-6 w-11 shrink-0 rounded-full bg-white/20 transition-colors peer-checked:bg-signal-violet peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-glow after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5"
      />
    </label>
  );
}
