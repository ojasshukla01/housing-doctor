/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/Badge
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "primary" | "secondary" | "neutral" | "success" | "dark" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-blue-600 text-white shadow-sm shadow-blue-200",
  secondary: "bg-blue-50 text-blue-700",
  neutral: "bg-slate-100 text-slate-600",
  success: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  dark: "bg-slate-950 text-slate-200",
  outline: "border border-slate-200 text-slate-600 bg-transparent",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  children: ReactNode;
};

export function Badge({
  variant = "secondary",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
