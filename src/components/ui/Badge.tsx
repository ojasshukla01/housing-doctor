import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "amber" | "neutral" | "inverse" | "dark" | "success";

const variantClasses: Record<BadgeVariant, string> = {
  amber: "bg-amber-50 text-amber-800",
  neutral: "bg-stone-100 text-slate-700",
  inverse: "bg-white/10 text-amber-100",
  dark: "bg-slate-950 text-white",
  success: "bg-emerald-50 text-emerald-800",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  children: ReactNode;
};

export function Badge({
  variant = "amber",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-bold",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
