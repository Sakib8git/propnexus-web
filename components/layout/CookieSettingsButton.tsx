"use client";

/** Fires an event the cookie consent banner (built in a later step) listens for. */
export const OPEN_COOKIE_SETTINGS = "pn:open-cookie-settings";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      className="hover:text-white"
    >
      {label}
    </button>
  );
}
