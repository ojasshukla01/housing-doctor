/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/MembersPanel
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { addSocietyMember } from "@/app/actions/dashboard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormField";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Locale } from "@/lib/i18n";

export type MemberListRow = {
  id: string;
  fullName: string;
  flatLabel: string | null;
  role: string;
  email?: string;
  phone?: string | null;
};

type MembersPanelProps = {
  locale: Locale;
  canManage: boolean;
  /** When the viewer is MC but cannot add/remove directory rows (e.g. chair, treasurer). */
  readOnlyNote?: string | null;
  rows: MemberListRow[];
};

const ROLE_OPTIONS = [
  { value: "member", label: "Member / owner" },
  { value: "tenant", label: "Tenant / renter" },
  { value: "committee", label: "Managing committee" },
  { value: "secretary", label: "Secretary" },
  { value: "chairperson", label: "Chairperson" },
  { value: "treasurer", label: "Treasurer" },
  { value: "treasurer_readonly", label: "Treasurer (read-only)" },
  { value: "auditor", label: "Auditor" },
] as const;

export function MembersPanel({ locale, canManage, readOnlyNote, rows }: MembersPanelProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="grid gap-6">
      {readOnlyNote ? (
        <Card padding="sm" className="rounded-3xl border-amber-100 bg-amber-50/80">
          <p className="text-sm font-semibold text-amber-950">{readOnlyNote}</p>
        </Card>
      ) : null}
      {canManage ? (
        <Card padding="sm" className="rounded-3xl bg-slate-50">
          <p className="text-sm font-bold text-slate-900">Add flat owner or committee role</p>
          <form
            className="mt-4 grid gap-4 lg:grid-cols-2"
            onSubmit={async (e) => {
              e.preventDefault();
              setSubmitting(true);
              try {
                const form = e.currentTarget;
                const formData = new FormData(form);
                formData.set("locale", locale);
                const r = await addSocietyMember(formData);
                if (r && "error" in r && r.error) {
                  toast.error(r.error);
                  return;
                }
                toast.success("Member added");
                form.reset();
                router.refresh();
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <FormField label="Full name">
              <TextInput name="fullName" required />
            </FormField>
            <FormField label="Email login">
              <TextInput name="email" type="email" required autoComplete="off" />
            </FormField>
            <FormField label="Phone (optional)">
              <TextInput name="phone" type="tel" />
            </FormField>
            <FormField label="Flat / wing label">
              <TextInput name="flatLabel" required placeholder="A-402, Shop-3…" />
            </FormField>
            <FormField label="Role" className="lg:col-span-2">
              <SelectInput name="role" required>
                {ROLE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </SelectInput>
            </FormField>
            <Button
              type="submit"
              className="rounded-2xl lg:col-span-2"
              disabled={submitting}
            >
              {submitting ? "Adding…" : "Add member"}
            </Button>
          </form>
        </Card>
      ) : null}

      {rows.length === 0 ? (
        <EmptyState
          title="No members in directory"
          description="The committee has not added directory entries yet."
        />
      ) : (
        <div className="grid gap-3">
          {rows.map((m) => (
            <Card
              key={m.id}
              as="article"
              padding="sm"
              className="flex flex-col gap-2 border-slate-100 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-lg font-black text-slate-950">{m.fullName}</h3>
                <p className="text-sm font-semibold text-slate-500">
                  {m.flatLabel ?? "—"} · {m.role.replaceAll("_", " ")}
                </p>
                {m.email ? (
                  <p className="text-xs font-medium text-slate-600">{m.email}</p>
                ) : null}
                {m.phone ? (
                  <p className="text-xs font-medium text-slate-600">{m.phone}</p>
                ) : null}
              </div>
              <Badge variant="outline" className="uppercase tracking-[0.12em]">
                {m.role}
              </Badge>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
