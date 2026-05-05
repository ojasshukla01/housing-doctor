import { Resend } from "resend";
import { createServerSupabaseClient } from "@/lib/supabase";
import { expertHelpSchema } from "@/lib/validations";

export async function POST(request: Request) {
  // 1. Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  // 2. Validate with Zod
  const result = expertHelpSchema.safeParse(body);
  if (!result.success) {
    return Response.json(
      { error: "Validation failed", details: result.error.flatten() },
      { status: 422 }
    );
  }

  const { name, phone, city, urgency, issue, locale } = result.data;

  // 3. Store lead in Supabase
  try {
    const supabase = createServerSupabaseClient();
    const { error: dbError } = await supabase.from("leads").insert({
      name,
      phone,
      city,
      urgency,
      issue,
      locale,
    });

    if (dbError) {
      console.error("[expert-help] Supabase insert error:", dbError);
      // Don't expose DB error details to the client
      return Response.json(
        { error: "Failed to save your request. Please try again." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("[expert-help] Supabase client error:", err);
    return Response.json(
      { error: "Database configuration error. Contact support." },
      { status: 500 }
    );
  }

  // 4. Send notification email via Resend
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL ?? "leads@housingdoctor.in";
  const to = process.env.RESEND_TO_EMAIL ?? "admin@housingdoctor.in";

  try {
    await resend.emails.send({
      from,
      to,
      subject: `[Housing Doctor] New expert help request — ${city} (${urgency})`,
      html: `
        <h2>New expert help request</h2>
        <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Name</td><td>${name}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Phone</td><td>${phone}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">City</td><td>${city}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Urgency</td><td>${urgency}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Locale</td><td>${locale}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555;vertical-align:top">Issue</td><td>${issue.replace(/\n/g, "<br>")}</td></tr>
        </table>
      `,
    });
  } catch (err) {
    // Email failure is non-fatal — lead is already saved in Supabase.
    // Log it but still return success to the user.
    console.error("[expert-help] Resend email error:", err);
  }

  return Response.json({ ok: true }, { status: 200 });
}
