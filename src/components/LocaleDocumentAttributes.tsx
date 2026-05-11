/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/LocaleDocumentAttributes
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";

const htmlLangByLocale: Record<Locale, string> = {
  en: "en-IN",
  mr: "mr-IN",
  hi: "hi-IN",
};

type LocaleDocumentAttributesProps = {
  locale: Locale;
};

export function LocaleDocumentAttributes({
  locale,
}: LocaleDocumentAttributesProps) {
  useEffect(() => {
    document.documentElement.lang = htmlLangByLocale[locale];
    document.documentElement.dir = "ltr";
  }, [locale]);

  return null;
}
