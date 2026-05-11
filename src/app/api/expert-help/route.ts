/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/api/expert-help/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { Resend } from "resend";
import { db } from "@/db";
import { escapeHtml } from "@/lib/html-escape";
import { leads } from "@/db/schema";
import { rateLimitExpertHelpRequest } from "@/lib/expert-help-rate-limit";
import { notifyLeadWebhook } from "@/lib/lead-webhook";
import { clientIp, type RateLimitResult } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { expertHelpSchema } from "@/lib/validations";

function json(body: unknown, init: ResponseInit) {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  return new Response(JSON.stringify(body), { ...init, headers });
}

export async function POST(request: Request) {
  const limited: RateLimitResult = await rateLimitExpertHelpRequest(request);
  if (!limited.ok) {
    return json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request body" }, { status: 400 });
  }

  const result = expertHelpSchema.safeParse(body);
  if (!result.success) {
    return json(
      { error: "Validation failed", details: result.error.flatten() },
      { status: 422 },
    );
  }

  const {
    name,
    phone,
    city,
    urgency,
    issue,
    locale,
    turnstileToken,
    topicSlug,
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    utmTerm,
  } = result.data;

  const remoteIp = clientIp(request);
  const turnstileOk = await verifyTurnstileToken(turnstileToken, remoteIp);
  if (!turnstileOk) {
    return json(
      { error: "Verification failed. Refresh the page and try again." },
      { status: 403 },
    );
  }

  let insertedId: string;
  try {
    const [row] = await db
      .insert(leads)
      .values({
        name,
        phone,
        city,
        urgency,
        issue,
        locale,
        topicSlug: topicSlug ?? null,
        utmSource: utmSource ?? null,
        utmMedium: utmMedium ?? null,
        utmCampaign: utmCampaign ?? null,
        utmContent: utmContent ?? null,
        utmTerm: utmTerm ?? null,
      })
      .returning({ id: leads.id });

    if (!row) {
      return json(
        { error: "Failed to save your request. Please try again." },
        { status: 500 },
      );
    }

    insertedId = row.id;
  } catch (err) {
    console.error("[expert-help] Database insert error:", err);
    return json(
      { error: "Failed to save your request. Please try again." },
      { status: 500 },
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL ?? "leads@housingdoctor.in";
  const to = process.env.RESEND_TO_EMAIL ?? "admin@housingdoctor.in";

  try {
    await resend.emails.send({
      from,
      to,
      subject: `[Housing Doctor] New expert help request — ${city} (${urgency})${topicSlug ? ` [${topicSlug}]` : ""}`,
      html: `
        <h2>New expert help request</h2>
        <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Lead ID</td><td>${escapeHtml(insertedId)}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Name</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Phone</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">City</td><td>${escapeHtml(city)}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Urgency</td><td>${escapeHtml(urgency)}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Locale</td><td>${escapeHtml(locale)}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">Topic slug</td><td>${escapeHtml(topicSlug ?? "—")}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">utm_source</td><td>${escapeHtml(utmSource ?? "—")}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">utm_medium</td><td>${escapeHtml(utmMedium ?? "—")}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">utm_campaign</td><td>${escapeHtml(utmCampaign ?? "—")}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">utm_content</td><td>${escapeHtml(utmContent ?? "—")}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555">utm_term</td><td>${escapeHtml(utmTerm ?? "—")}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#555;vertical-align:top">Issue</td><td>${escapeHtml(issue).replace(/\n/g, "<br>")}</td></tr>
        </table>
      `,
    });
  } catch (err) {
    console.error("[expert-help] Resend email error:", err);
  }

  void notifyLeadWebhook({
    event: "expert_help.created",
    id: insertedId,
    createdAt: new Date().toISOString(),
    name,
    phone,
    city,
    urgency,
    issue,
    locale,
    topicSlug,
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    utmTerm,
  });

  return json({ ok: true }, { status: 200 });
}
