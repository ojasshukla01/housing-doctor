/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/FormField
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

type FormFieldProps = {
  label: ReactNode;
  children: ReactNode;
  className?: string;
};

const controlClassName =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

export function FormField({ label, children, className }: FormFieldProps) {
  return (
    <label className={cn("grid gap-2 text-sm font-bold text-slate-700", className)}>
      {label}
      {children}
    </label>
  );
}

export function TextInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(controlClassName, className)} {...props} />;
}

export function SelectInput({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(controlClassName, className)} {...props}>
      {children}
    </select>
  );
}

export function TextareaInput({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(controlClassName, className)} {...props} />;
}
