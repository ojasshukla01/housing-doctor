"use client";

import { useTransition, useState, useMemo, useRef } from "react";
import {
  dashboardDemoCopy,
  dashboardModuleCopy,
  type DashboardModule,
  type DashboardRecord,
} from "@/content/platform";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormField";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { toast } from "sonner";
import type { Locale } from "@/lib/i18n";
import { createDashboardRecord } from "@/app/actions";
import type { dashboardRecords } from "@/db/schema";

type SocietyDashboardDemoProps = {
  locale: Locale;
  modules: DashboardModule[];
  initialDbRecords: Array<typeof dashboardRecords.$inferSelect>;
};

type RecordsByModule = Record<string, DashboardRecord[]>;

function createInitialRecords(modules: DashboardModule[], dbRecords: Array<typeof dashboardRecords.$inferSelect>): RecordsByModule {
  const recordsMap: RecordsByModule = {};
  
  modules.forEach((module) => {
    const dbDocs = dbRecords
      .filter((r) => r.moduleSlug === module.slug)
      .map((r) => ({
        id: r.id,
        title: r.title,
        meta: r.meta,
        status: r.status,
      }));
    // If DB has records for this module, use them. Otherwise, fall back to static demo data.
    recordsMap[module.slug] = dbDocs.length > 0 ? dbDocs : module.records;
  });

  return recordsMap;
}

export function SocietyDashboardDemo({ locale, modules, initialDbRecords }: SocietyDashboardDemoProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [activeSlug, setActiveSlug] = useState(modules[0]?.slug ?? "");
  const [isPending, startTransition] = useTransition();

  // We still keep local state for optimistic UI updates
  const [records, setRecords] = useState<RecordsByModule>(() =>
    createInitialRecords(modules, initialDbRecords),
  );
  const activeModule = useMemo(
    () => modules.find((module) => module.slug === activeSlug) ?? modules[0],
    [activeSlug, modules],
  );
  const activeRecords = activeModule ? records[activeModule.slug] ?? [] : [];
  const copy = dashboardDemoCopy[locale];
  const moduleCopy = dashboardModuleCopy[locale];
  const activeCopy = activeModule ? moduleCopy[activeModule.slug] : null;
  const totalOpenItems = Object.values(records)
    .flat()
    .filter((record) =>
      ["Open", "Pending", "Unpaid", "Recovery", "Draft", "Review due"].includes(
        record.status,
      ),
    ).length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeModule) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const title = String(formData.get("title") ?? "").trim();
    const meta = String(formData.get("meta") ?? "").trim();
    const status = String(formData.get("status") ?? "").trim();

    if (!title || !meta || !status) return;

    // Optimistic update
    const newRecord: DashboardRecord = {
      id: `${activeModule.slug}-temp-${Date.now()}`,
      title,
      meta,
      status,
    };

    setRecords((current) => ({
      ...current,
      [activeModule.slug]: [newRecord, ...(current[activeModule.slug] ?? [])],
    }));

    formData.append("moduleSlug", activeModule.slug);
    
    // Reset form immediately
    formRef.current?.reset();

    // Call server action
    startTransition(async () => {
      const result = await createDashboardRecord(formData);
      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success("Record created successfully!");
      }
    });
  }

  if (!activeModule || !activeCopy) {
    return null;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr]">
      <Card as="aside" padding="sm">
        <div className="grid grid-cols-2 gap-3">
          <Card variant="dark" padding="sm" className="rounded-2xl">
            <p className="text-3xl font-black">
              {Object.values(records).flat().length}
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
              {copy.demoRecords}
            </p>
          </Card>
          <Card variant="soft" padding="sm" className="rounded-2xl bg-blue-100 text-slate-950">
            <p className="text-3xl font-black">{totalOpenItems}</p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
              {copy.actionItems}
            </p>
          </Card>
        </div>
        <div className="mt-4 grid gap-2">
          {modules.map((module) => (
            <button
              key={module.slug}
              type="button"
              onClick={() => setActiveSlug(module.slug)}
              className={`rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                module.slug === activeModule.slug
                  ? "bg-blue-300 text-slate-950"
                  : "bg-slate-50 text-slate-700 hover:bg-blue-50"
              }`}
            >
              <span className="block">{moduleCopy[module.slug].title}</span>
              <span className="mt-1 block text-xs font-medium opacity-70">
                {(records[module.slug] ?? []).length} {copy.records}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <Card as="section" id={activeModule.slug} className="shadow-xl shadow-blue-100/70">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={activeCopy.title}
            subtitle={activeCopy.summary}
            className="max-w-2xl"
          />
          <Badge variant="outline">
            {copy.sessionOnly}
          </Badge>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          key={activeModule.slug} // Reset form on tab change
          className="mt-8 grid gap-4 rounded-3xl bg-slate-50 p-5 lg:grid-cols-[1fr_1fr_0.7fr_auto]"
        >
          {activeModule.fields.map((field, index) => {
            if (field.type === "select") {
              return (
                <FormField key={field.name} label={activeCopy.fields[index]}>
                  <SelectInput
                    name={field.name}
                    required
                  >
                    <option value="">{copy.select}</option>
                    {activeCopy.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </SelectInput>
                </FormField>
              );
            }

            return (
              <FormField key={field.name} label={activeCopy.fields[index]}>
                <TextInput
                  name={field.name}
                  required
                  type={field.type}
                />
              </FormField>
            );
          })}
          <Button type="submit" className="self-end rounded-2xl" disabled={isPending}>
            {isPending ? "..." : activeCopy.actionLabel}
          </Button>
        </form>

        {activeRecords.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title={`No ${activeCopy.title.toLowerCase()}`}
              description="Use the form above to add your first record to this module."
            />
          </div>
        ) : (
          <div className="mt-6 grid gap-3">
            {activeRecords.map((record) => (
            <Card
              as="article"
              key={record.id}
              padding="sm"
              className="flex flex-col gap-3 border-slate-100 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-lg font-black text-slate-950">
                  {record.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  {record.meta}
                </p>
              </div>
              <Badge variant="primary" className="uppercase tracking-[0.16em]">
                {record.status}
              </Badge>
            </Card>
          ))}
        </div>
        )}
      </Card>
    </div>
  );
}
