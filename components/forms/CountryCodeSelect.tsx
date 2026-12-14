"use client";

import { ChevronDown, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { countries, findCountry } from "@/lib/countries";

/**
 * Searchable country dial-code picker (ARIA combobox + listbox).
 * Keyboard: Enter/Space/ArrowDown opens, type to filter, arrows move, Enter selects, Esc closes.
 */
export function CountryCodeSelect({
  value,
  onChange,
  invalid,
}: {
  value: string;
  onChange: (iso: string) => void;
  invalid?: boolean;
}) {
  const id = useId();
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = findCountry(value) ?? countries[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.replace("+", "").startsWith(q) ||
        c.iso.toLowerCase() === q,
    );
  }, [query]);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const openList = () => {
    setQuery("");
    setActive(
      Math.max(
        0,
        countries.findIndex((c) => c.iso === selected.iso),
      ),
    );
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const choose = (iso: string) => {
    onChange(iso);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[active]) choose(filtered[active].iso);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${selected.name} ${selected.dial}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            openList();
          }
        }}
        className={`flex h-full min-h-[49px] w-full items-center gap-2 border-0 border-b bg-transparent text-left text-white transition-colors hover:border-violet-glow ${
          invalid ? "border-rose-300" : "border-white/25"
        }`}
      >
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-soft-lavender">
          {selected.iso}
        </span>
        <span className="font-medium tabular-nums">{selected.dial}</span>
        <ChevronDown
          aria-hidden
          className={`ml-auto size-4 text-violet-glow transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 z-30 mt-2 w-72 overflow-hidden rounded-xl border border-white/10 bg-midnight-ink shadow-2xl shadow-black/50">
          <div className="relative border-b border-white/10">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40"
            />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={filtered[active] ? `${id}-${filtered[active].iso}` : undefined}
              aria-label="Search country or code"
              placeholder="Search country or code"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              className="w-full bg-transparent py-3 pr-3 pl-9 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
          </div>
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="Countries"
            className="max-h-64 overflow-y-auto py-1"
          >
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-sm text-white/50">No matches</li>
            )}
            {filtered.map((c, i) => (
              <li
                key={c.iso}
                id={`${id}-${c.iso}`}
                data-index={i}
                role="option"
                aria-selected={c.iso === selected.iso}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(c.iso)}
                onPointerMove={() => setActive(i)}
                className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm ${
                  i === active ? "bg-signal-violet text-white" : "text-white/80"
                }`}
              >
                <span className="w-7 text-[11px] font-semibold text-white/50">{c.iso}</span>
                <span className="flex-1 truncate">{c.name}</span>
                <span className="text-white/60 tabular-nums">{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
