/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/validations
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { z } from "zod";
import { KNOWN_TOPIC_SLUGS } from "@/lib/expert-help-routing";

const optionalUpto = (max: number) =>
  z
    .string()
    .max(max)
    .optional()
    .transform((v) => {
      const t = v?.trim();
      return t && t.length > 0 ? t : undefined;
    });

export const expertHelpSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long")
    .regex(/^[+\d\s\-()]+$/, "Invalid phone number format"),
  city: z
    .string()
    .min(2, "City must be at least 2 characters")
    .max(100, "City name is too long"),
  urgency: z.enum(["General guidance", "Within 7 days", "Urgent"]),
  issue: z
    .string()
    .min(10, "Please describe your issue in at least 10 characters")
    .max(2000, "Description is too long"),
  locale: z.enum(["en", "mr", "hi"]),
  topicSlug: optionalUpto(80).refine(
    (s) => s === undefined || KNOWN_TOPIC_SLUGS.has(s),
    "Invalid topic",
  ),
  utmSource: optionalUpto(120),
  utmMedium: optionalUpto(120),
  utmCampaign: optionalUpto(120),
  utmContent: optionalUpto(120),
  utmTerm: optionalUpto(120),
  // Honeypot: must be absent, null, or empty (bots often fill hidden fields)
  company: z.string().max(0).nullish(),
  /** Cloudflare Turnstile token when captcha is enabled (see NEXT_PUBLIC_TURNSTILE_SITE_KEY). */
  turnstileToken: z.string().min(1).optional(),
});

export type ExpertHelpPayload = z.infer<typeof expertHelpSchema>;
