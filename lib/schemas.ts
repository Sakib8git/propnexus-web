import { z } from "zod";
import { contactBlock } from "@/content/home";
import { findCountry } from "@/lib/countries";

/** Shared by the client form and the /api/contact route, so both validate the same way. */
export const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name.")
    .max(60, "That name is too long."),
  email: z.string().trim().max(120).pipe(z.email("Please enter a valid email address.")),
  country: z.string().refine((iso) => Boolean(findCountry(iso)), "Please choose a country code."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .pipe(z.string().regex(/^\d{6,14}$/, "Please enter a valid phone number (digits only).")),
  category: z.enum(contactBlock.categories as [string, ...string[]], {
    error: "Please choose a category.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(2000, "Please keep your message under 2000 characters."),
  /** Honeypot: real users never fill this in. */
  company: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().max(120).pipe(z.email("Please enter a valid email address.")),
  company: z.string().optional(),
});

/** Flatten zod issues to { field: firstMessage }. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
