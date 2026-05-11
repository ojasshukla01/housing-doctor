/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/Card
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardVariant = "default" | "soft" | "dark" | "glass" | "bordered";
type CardPadding = "sm" | "md" | "lg";

const variantClasses: Record<CardVariant, string> = {
  default: "border border-blue-100/50 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
  soft: "border border-slate-100 bg-slate-50/50",
  dark: "bg-slate-950 text-white shadow-xl shadow-slate-900/10",
  glass: "border border-white/20 bg-white/10 backdrop-blur-md text-white",
  bordered: "border-2 border-slate-100 bg-white hover:border-blue-200",
};

const paddingClasses: Record<CardPadding, string> = {
  sm: "p-4",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-12",
};

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "aside" | "div" | "section" | "form";
  variant?: CardVariant;
  padding?: CardPadding;
  hover?: boolean;
  children: ReactNode;
};

export function Card({
  as: Component = "div",
  variant = "default",
  padding = "md",
  hover = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-[2.5rem] transition-all duration-300",
        variantClasses[variant],
        paddingClasses[padding],
        hover && "hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
