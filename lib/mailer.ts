import "server-only";

/**
 * Email delivery for form submissions.
 *
 * TODO(client): choose the provider. Resend is wired up below via its REST API
 * (no extra dependency). To use it, set:
 *   RESEND_API_KEY      API key from resend.com
 *   CONTACT_TO_EMAIL    inbox that receives enquiries, e.g. hello@propnexusglobal.com
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "PropNexus Website <web@propnexusglobal.com>"
 * For SMTP instead, replace sendEmail() with a nodemailer transport (ask before adding it).
 */

type Email = { subject: string; text: string; replyTo?: string };

export function isMailerConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
}

export async function sendEmail({ subject, text, replyTo }: Email) {
  if (!isMailerConfigured()) {
    // In development, log instead of sending so the form can be tested end to end.
    if (process.env.NODE_ENV !== "production") {
      console.info(`[mailer] Not configured, would send:\n${subject}\n${text}`);
      return { ok: true as const, dev: true };
    }
    console.error("[mailer] RESEND_API_KEY / CONTACT_TO_EMAIL are not set.");
    return { ok: false as const };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "PropNexus Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL],
      subject,
      text,
      reply_to: replyTo,
    }),
  });

  if (!res.ok) {
    console.error("[mailer] Resend error", res.status, await res.text().catch(() => ""));
    return { ok: false as const };
  }
  return { ok: true as const };
}
