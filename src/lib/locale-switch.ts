/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/locale-switch
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { locales, type Locale } from "@/lib/i18n";

const localePattern = locales.join("|");

/** Matches `/en`, `/en/...` at the start of the pathname (App Router `[locale]` segment). */
const localePrefixRe = new RegExp(`^\\/(${localePattern})(?=\\/|$)`);

/**
 * Replaces the leading locale segment, preserving the rest of the path.
 * `/en/dashboard/foo` + `mr` → `/mr/dashboard/foo`
 */
export function swapLocaleInPathname(pathname: string, newLocale: Locale): string {
  return pathname.replace(localePrefixRe, `/${newLocale}`);
}
