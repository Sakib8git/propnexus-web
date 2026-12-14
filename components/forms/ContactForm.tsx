"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { contactBlock } from "@/content/home";
import { contactSchema, fieldErrors, type ContactInput } from "@/lib/schemas";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { Button } from "@/components/ui/Button";
import { CountryCodeSelect } from "./CountryCodeSelect";

type Status = "idle" | "submitting" | "success" | "error";

const empty: ContactInput = {
  firstName: "",
  email: "",
  country: DEFAULT_COUNTRY,
  phone: "",
  category: "",
  message: "",
  company: "",
};

const field =
  "w-full rounded-xl border bg-white/5 px-4 py-3.5 text-white placeholder:text-white/35 transition-colors hover:bg-white/[0.07] focus:border-violet-glow focus:bg-white/[0.08] focus:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (name: keyof ContactInput, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    // After the first submit attempt, re-validate live so errors clear as they're fixed
    if (submitted) {
      const r = contactSchema.safeParse(next);
      setErrors(r.success ? {} : fieldErrors(r.error));
    }
  };

  const focusFirstError = (errs: Record<string, string>) => {
    const first = Object.keys(errs)[0];
    requestAnimationFrame(() =>
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"] button`)
        ?.focus(),
    );
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setServerError("");
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        fields?: Record<string, string>;
      };
      if (res.ok && data.ok) {
        setStatus("success");
        setValues(empty);
        setSubmitted(false);
        return;
      }
      if (data.fields) {
        setErrors(data.fields);
        focusFirstError(data.fields);
      }
      setStatus("error");
      setServerError(contactBlock.error);
    } catch {
      setStatus("error");
      setServerError(contactBlock.error);
    }
  }

  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-rose-300">
        {errors[name]}
      </p>
    ) : null;

  const a11y = (name: string) => ({
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const border = (name: string) => (errors[name] ? "border-rose-300" : "border-white/15");

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[520px] flex-col items-start justify-center"
          >
            <CheckCircle2 aria-hidden className="size-12 text-violet-glow" strokeWidth={1.5} />
            <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
              {contactBlock.success.title}
            </h3>
            <p className="mt-3 max-w-md text-white/70">{contactBlock.success.text}</p>
            <Button variant="outline-light" className="mt-8" onClick={() => setStatus("idle")}>
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-describedby={serverError ? "form-error" : undefined}
            className="grid gap-5 sm:grid-cols-2"
          >
            <div>
              <Label htmlFor="firstName">First name</Label>
              <input
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                placeholder="Your first name"
                value={values.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                className={`${field} ${border("firstName")}`}
                {...a11y("firstName")}
              />
              {err("firstName")}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="name@company.com"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                className={`${field} ${border("email")}`}
                {...a11y("email")}
              />
              {err("email")}
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="phone">Phone</Label>
              <div className="grid grid-cols-[132px_1fr] gap-3">
                <div data-field="country">
                  <CountryCodeSelect
                    value={values.country}
                    onChange={(iso) => set("country", iso)}
                    invalid={Boolean(errors.country)}
                  />
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  inputMode="tel"
                  placeholder="50 123 4567"
                  value={values.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={`${field} ${border("phone")}`}
                  {...a11y("phone")}
                />
              </div>
              {err("country")}
              {err("phone")}
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="category">I am a</Label>
              <div className="relative">
                <select
                  id="category"
                  name="category"
                  value={values.category}
                  onChange={(e) => set("category", e.target.value)}
                  className={`${field} ${border("category")} appearance-none pr-11 ${
                    values.category ? "" : "text-white/35"
                  }`}
                  {...a11y("category")}
                >
                  <option value="" disabled className="bg-midnight-ink">
                    Choose a category
                  </option>
                  {contactBlock.categories.map((c) => (
                    <option key={c} value={c} className="bg-midnight-ink text-white">
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-white/60"
                />
              </div>
              {err("category")}
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us about your project, timeline and goals"
                value={values.message}
                onChange={(e) => set("message", e.target.value)}
                className={`${field} ${border("message")} resize-y`}
                {...a11y("message")}
              />
              {err("message")}
            </div>

            {/* Honeypot: hidden from people and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={(e) => set("company", e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-5 sm:col-span-2">
              <p className="text-sm leading-relaxed text-white/55">
                {contactBlock.consent.before}
                <Link
                  href="/privacy-policy"
                  className="text-violet-glow underline underline-offset-4 hover:text-white"
                >
                  {contactBlock.consent.linkLabel}
                </Link>
                {contactBlock.consent.after}
              </p>

              {serverError && (
                <p
                  id="form-error"
                  role="alert"
                  className="rounded-xl border border-rose-300/40 bg-rose-400/10 px-4 py-3 text-sm text-rose-200"
                >
                  {serverError}
                </p>
              )}

              <Button
                type="submit"
                arrow={status !== "submitting"}
                disabled={status === "submitting"}
                className="self-start"
              >
                {status === "submitting" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
                  </span>
                ) : (
                  contactBlock.submit
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-white/85">
      {children}
    </label>
  );
}
