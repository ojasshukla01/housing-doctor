/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Locale } from "@/lib/i18n";

// Detect preferred locale from the browser's Accept-Language header.
// Falls back to English if the browser preference isn't supported.
function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "en";

  // Parse "mr-IN,mr;q=0.9,en;q=0.8" → ["mr-IN", "mr", "en"]
  const preferred = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase());

  for (const lang of preferred) {
    if (lang.startsWith("mr")) return "mr";
    if (lang.startsWith("hi")) return "hi";
    if (lang.startsWith("en")) return "en";
  }

  return "en";
}

export default async function Home() {
  const headersList = await headers();
  const acceptLanguage = headersList.get("accept-language");
  const locale = detectLocale(acceptLanguage);
  redirect(`/${locale}`);
}
