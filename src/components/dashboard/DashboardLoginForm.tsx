/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/DashboardLoginForm
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useActionState } from "react";

import { loginWithEmail } from "@/app/actions/dashboard";
import { Button } from "@/components/ui/Button";
import { FormField, TextInput } from "@/components/ui/FormField";
import { dashboardPageCopy } from "@/content/platform";
import type { Locale } from "@/lib/i18n";

type DashboardLoginFormProps = {
  locale: Locale;
};

export function DashboardLoginForm({ locale }: DashboardLoginFormProps) {
  const [state, action, pending] = useActionState(loginWithEmail, null);
  const copy = dashboardPageCopy[locale];

  return (
    <form action={action} className="grid max-w-md gap-4">
      <input type="hidden" name="locale" value={locale} />
      {state?.error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {state.error}
        </p>
      ) : null}
      <FormField label={copy.loginEmailLabel}>
        <TextInput name="email" type="email" autoComplete="email" required />
      </FormField>
      <Button type="submit" className="rounded-2xl" disabled={pending}>
        {pending ? copy.loginCtaPending : copy.loginCta}
      </Button>
      <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600">
        {copy.loginHelpHint}
      </p>
    </form>
  );
}
