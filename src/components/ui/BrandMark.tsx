import Link from "next/link";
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
      <span className="flex size-12 items-center justify-center rounded-2xl bg-slate-950 shadow-lg shadow-amber-200/70 ring-1 ring-amber-200 transition-transform duration-200 group-hover:-translate-y-0.5">
        <svg
          aria-hidden="true"
          className="size-9"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M32 6L50 13V27C50 38.7 42.8 49.2 32 54C21.2 49.2 14 38.7 14 27V13L32 6Z"
            fill="#F59E0B"
          />
          <path
            d="M20 29L32 19L44 29"
            stroke="#0F172A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M23 28V43H41V28" fill="#FFFBEB" />
          <path
            d="M28 36H36M32 32V40"
            stroke="#0F172A"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M32 6L50 13V27C50 38.7 42.8 49.2 32 54C21.2 49.2 14 38.7 14 27V13L32 6Z"
            stroke="#FFFBEB"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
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
            inverse ? "text-amber-200" : "text-slate-500",
          )}
        >
          {copy.common.tagline}
        </span>
      </span>
    </Link>
  );
}
