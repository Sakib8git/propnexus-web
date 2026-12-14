import { contactSchema, fieldErrors } from "@/lib/schemas";
import { findCountry } from "@/lib/countries";
import { sendEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success, send nothing.
  if (
    typeof body === "object" &&
    body &&
    "company" in body &&
    (body as { company?: string }).company
  ) {
    return Response.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fields: fieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  const d = parsed.data;
  const dial = findCountry(d.country)?.dial ?? "";
  const result = await sendEmail({
    subject: `New enquiry: ${d.firstName} (${d.category})`,
    replyTo: d.email,
    text: [
      `Name: ${d.firstName}`,
      `Email: ${d.email}`,
      `Phone: ${dial} ${d.phone}`,
      `Category: ${d.category}`,
      "",
      d.message,
    ].join("\n"),
  });

  if (!result.ok) {
    return Response.json(
      { ok: false, error: "We couldn't send your message right now." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
