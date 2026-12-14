import { fieldErrors, newsletterSchema } from "@/lib/schemas";
import { sendEmail } from "@/lib/mailer";

/**
 * Newsletter sign-up.
 * TODO(client): connect the mailing-list provider (e.g. Mailchimp, Brevo, Resend Audiences).
 * Until then each sign-up is emailed to CONTACT_TO_EMAIL so no subscriber is lost.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: fieldErrors(parsed.error).email ?? "Invalid email." },
      { status: 422 },
    );
  }
  if (parsed.data.company) return Response.json({ ok: true });

  const result = await sendEmail({
    subject: "New newsletter subscriber",
    text: `Email: ${parsed.data.email}`,
  });
  if (!result.ok) {
    return Response.json({ ok: false, error: "Subscription failed." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
