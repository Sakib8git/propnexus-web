"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { newsletterBlock } from "@/content/home";
import { fieldErrors, newsletterSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email, company });
    if (!parsed.success) {
      setStatus("error");
      setMessage(fieldErrors(parsed.error).email ?? newsletterBlock.error);
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(newsletterBlock.error);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="flex items-center gap-3 text-lg text-white">
        <CheckCircle2 aria-hidden className="size-7 shrink-0 text-violet-glow" />
        {newsletterBlock.success}
      </p>
    );
  }

  const hasError = status === "error";

  return (
    <form noValidate onSubmit={onSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 rounded-2xl bg-white/5 p-2 ring-1 ring-white/15 focus-within:ring-violet-glow sm:flex-row sm:rounded-full">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={newsletterBlock.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (hasError) setStatus("idle");
          }}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? "newsletter-error" : "newsletter-consent"}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
        />
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="absolute -left-[9999px] h-px w-px"
        />
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <span className="flex items-center gap-2">
              <Loader2 aria-hidden className="size-4 animate-spin" /> Subscribing…
            </span>
          ) : (
            newsletterBlock.submit
          )}
        </Button>
      </div>
      {hasError ? (
        <p id="newsletter-error" role="alert" className="mt-3 px-2 text-sm text-rose-300">
          {message}
        </p>
      ) : (
        <p id="newsletter-consent" className="mt-3 px-2 text-xs text-white/50">
          {newsletterBlock.consent}
        </p>
      )}
    </form>
  );
}
