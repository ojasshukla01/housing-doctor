import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardVariant = "default" | "soft" | "dark" | "glass";
type CardPadding = "sm" | "md" | "lg";

const variantClasses: Record<CardVariant, string> = {
  default: "border border-amber-100/80 bg-white shadow-sm shadow-amber-100",
  soft: "border border-stone-100 bg-stone-50",
  dark: "bg-slate-950 text-white shadow-lg shadow-slate-200",
  glass: "border border-white/10 bg-white/10 text-white",
};

const paddingClasses: Record<CardPadding, string> = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "aside" | "div" | "section" | "form";
  variant?: CardVariant;
  padding?: CardPadding;
  children: ReactNode;
};

export function Card({
  as: Component = "div",
  variant = "default",
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-[2rem] transition-transform duration-200",
        variantClasses[variant],
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
