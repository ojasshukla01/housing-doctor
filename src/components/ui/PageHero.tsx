/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/PageHero
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  inverse?: boolean;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  actions,
  aside,
  inverse = false,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        inverse ? "bg-slate-950 text-white" : "bg-slate-50",
        className,
      )}
    >
      {!inverse ? (
        <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-blue-100 to-transparent" />
      ) : null}
      <div
        className={cn(
          "mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:px-8 lg:py-20",
          aside && "lg:grid-cols-[1.05fr_0.95fr]",
        )}
      >
        <div>
          {eyebrow ? (
            <p
              className={cn(
                "inline-flex rounded-full px-4 py-2 text-sm font-bold shadow-sm transition-colors duration-200",
                inverse
                  ? "bg-white/10 text-blue-200"
                  : "bg-white text-blue-700",
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={cn(
              "mt-6 max-w-4xl text-4xl font-black tracking-tight text-balance transition-colors duration-200 sm:text-5xl lg:text-6xl",
              inverse ? "text-white" : "text-slate-950",
            )}
          >
            {title}
          </h1>
          {subtitle ? (
            <p
              className={cn(
                "mt-6 max-w-3xl text-lg leading-8",
                inverse ? "text-slate-300" : "text-slate-700",
              )}
            >
              {subtitle}
            </p>
          ) : null}
          {actions ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>
          ) : null}
        </div>
        {aside ? <div>{aside}</div> : null}
      </div>
    </section>
  );
}
