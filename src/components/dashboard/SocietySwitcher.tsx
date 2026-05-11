/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/SocietySwitcher
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useActionState } from "react";

import { switchSocietyAction } from "@/app/actions/dashboard";
import { Button } from "@/components/ui/Button";
import { FormField, SelectInput } from "@/components/ui/FormField";
import type { Locale } from "@/lib/i18n";

type SocietySwitcherProps = {
  locale: Locale;
  societies: Array<{ id: string; name: string }>;
  activeSocietyId: string;
};

export function SocietySwitcher({
  locale,
  societies,
  activeSocietyId,
}: SocietySwitcherProps) {
  const [state, action, pending] = useActionState(switchSocietyAction, null);

  return (
    <div className="grid gap-2">
      {state?.error ? (
        <p className="text-xs font-semibold text-red-700">{state.error}</p>
      ) : null}
      <form action={action} className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="locale" value={locale} />
        <FormField label="Active society (platform admin)" className="min-w-[14rem]">
          <SelectInput name="societyId" required defaultValue={activeSocietyId}>
            {societies.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </SelectInput>
        </FormField>
        <Button type="submit" className="rounded-2xl" disabled={pending}>
          {pending ? "…" : "Switch"}
        </Button>
      </form>
    </div>
  );
}
