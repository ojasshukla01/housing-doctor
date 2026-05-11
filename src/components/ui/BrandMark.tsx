/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/BrandMark
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import Link from "next/link";
import Image from "next/image";
import { dictionary } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type BrandMarkProps = {
  locale: Locale;
  href?: string;
  inverse?: boolean;
};

export function BrandMark({
  locale,
  href = `/${locale}`,
  inverse = false,
}: BrandMarkProps) {
  const copy = dictionary[locale];

  return (
    <Link href={href} className="group inline-flex items-center gap-3">
      <span className="relative flex size-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg shadow-blue-200/50 ring-1 ring-slate-100 transition-transform duration-200 group-hover:-translate-y-0.5">
        <Image src="/housing_doctor_main_logo.png" alt="Housing Doctor Logo" fill sizes="48px" className="object-cover" />
      </span>
      <span>
        <span
          className={cn(
            "block text-lg font-black tracking-tight",
            inverse ? "text-white" : "text-slate-950",
          )}
        >
          Housing Doctor
        </span>
        <span
          className={cn(
            "block text-xs font-medium uppercase tracking-[0.24em]",
            inverse ? "text-blue-200" : "text-blue-600/80",
          )}
        >
          {copy.common.tagline}
        </span>
      </span>
    </Link>
  );
}
