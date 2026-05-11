/**
 * @fileoverview Optional outbound webhook after expert-help lead persistence (CRM/automation).
 * @module lib/lead-webhook
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export type LeadWebhookPayload = {
  event: "expert_help.created";
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  city: string;
  urgency: string;
  issue: string;
  locale: string;
  /** Topic guide slug for CRM routing (e.g. society-elections). */
  topicSlug?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
};

/**
 * Optional CRM / automation hook: POST JSON to LEADS_WEBHOOK_URL.
 * Failures are logged only; the user is still confirmed after DB + email path.
 */
export async function notifyLeadWebhook(payload: LeadWebhookPayload): Promise<void> {
  const url = process.env.LEADS_WEBHOOK_URL?.trim();
  if (!url) return;

  const secret = process.env.LEADS_WEBHOOK_SECRET?.trim();
  const headers: HeadersInit = {
    "content-type": "application/json",
    ...(secret ? { authorization: `Bearer ${secret}` } : {}),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error(
        "[lead-webhook] Non-OK response:",
        res.status,
        await res.text().catch(() => ""),
      );
    }
  } catch (err) {
    console.error("[lead-webhook] Request failed:", err);
  }
}
