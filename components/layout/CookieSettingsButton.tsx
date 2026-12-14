"use client";

/** Fires the event the cookie banner listens for, so visitors can change their choice. */
export const OPEN_COOKIE_SETTINGS = "pn:open-cookie-settings";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      className="font-semibold text-white uppercase hover:text-violet-glow"
    >
      {label}
    </button>
  );
}
