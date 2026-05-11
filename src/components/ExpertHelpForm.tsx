/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ExpertHelpForm
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { FormEvent, Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Turnstile } from "@marsidev/react-turnstile";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  FormField,
  SelectInput,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";
import { dictionary } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import {
  buildExpertHelpIssueDraft,
  isKnownTopicSlug,
  utmFromSearchParams,
} from "@/lib/expert-help-routing";

type ExpertHelpFormProps = {
  locale: Locale;
};

type FormState = "idle" | "loading" | "success" | "error";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

function ExpertHelpFormFields({
  locale,
  initialIssue,
  resolvedTopic,
}: ExpertHelpFormProps & {
  initialIssue: string;
  resolvedTopic: string | null;
}) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState(false);
  const [issue, setIssue] = useState(initialIssue);
  const searchParams = useSearchParams();
  const labels = dictionary[locale].form;

  const utm = useMemo(() => utmFromSearchParams(searchParams), [searchParams]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (turnstileSiteKey && !turnstileToken) {
      setCaptchaError(true);
      setFormState("error");
      return;
    }

    setCaptchaError(false);
    setFormState("loading");

    const formData = new FormData(event.currentTarget);
    const payload: Record<string, unknown> = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      city: formData.get("city") as string,
      urgency: formData.get("urgency") as string,
      issue: formData.get("issue") as string,
      locale,
      company: String(formData.get("company") ?? ""),
      topicSlug: resolvedTopic ?? undefined,
      utmSource: utm.utm_source,
      utmMedium: utm.utm_medium,
      utmCampaign: utm.utm_campaign,
      utmContent: utm.utm_content,
      utmTerm: utm.utm_term,
    };
    if (turnstileToken) {
      payload.turnstileToken = turnstileToken;
    }

    try {
      const response = await fetch("/api/expert-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setFormState("error");
        setTurnstileToken(null);
        return;
      }

      const data = (await response.json()) as { ok?: boolean };
      if (data.ok) {
        setFormState("success");
        setTurnstileToken(null);
        event.currentTarget.reset();
        setIssue(initialIssue);
      } else {
        setFormState("error");
        setTurnstileToken(null);
      }
    } catch {
      setFormState("error");
      setTurnstileToken(null);
    }
  }

  return (
    <Card className="shadow-xl shadow-blue-100/70 transition-shadow duration-200 hover:shadow-blue-100">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label={labels.name}>
            <TextInput
              name="name"
              required
              disabled={formState === "loading" || formState === "success"}
            />
          </FormField>
          <FormField label={labels.phone}>
            <TextInput
              name="phone"
              required
              disabled={formState === "loading" || formState === "success"}
            />
          </FormField>
          <FormField label={labels.city}>
            <TextInput
              name="city"
              required
              placeholder={labels.cityPlaceholder}
              disabled={formState === "loading" || formState === "success"}
            />
          </FormField>
          <FormField label={labels.urgency}>
            <SelectInput
              name="urgency"
              disabled={formState === "loading" || formState === "success"}
            >
              {labels.urgencyOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectInput>
          </FormField>
        </div>
        <FormField label={labels.issue} className="mt-5">
          <TextareaInput
            name="issue"
            required
            rows={6}
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            disabled={formState === "loading" || formState === "success"}
          />
        </FormField>

        {turnstileSiteKey ? (
          <div className="mt-5 flex min-h-[65px] justify-center overflow-hidden">
            <Turnstile
              siteKey={turnstileSiteKey}
              onSuccess={(token) => {
                setTurnstileToken(token);
                setCaptchaError(false);
              }}
              onExpire={() => setTurnstileToken(null)}
              onError={() => setTurnstileToken(null)}
            />
          </div>
        ) : null}

        <Button
          type="submit"
          className="mt-6 w-full rounded-2xl transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99]"
          size="lg"
          disabled={formState === "loading" || formState === "success"}
          aria-busy={formState === "loading"}
        >
          {formState === "loading" ? labels.submitting : labels.submit}
        </Button>

        {formState === "success" && (
          <p
            role="status"
            className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
          >
            {labels.success}
          </p>
        )}

        {formState === "error" && (
          <p
            role="alert"
            className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
          >
            {captchaError ? labels.captchaRequired : labels.errorGeneric}
          </p>
        )}
      </form>
    </Card>
  );
}

function ExpertHelpFormWithTopic(props: ExpertHelpFormProps) {
  const searchParams = useSearchParams();
  const topicKey = searchParams.get("topic") ?? "";
  const resolvedTopic = useMemo(
    () => (isKnownTopicSlug(topicKey) ? topicKey : null),
    [topicKey],
  );
  const initialIssue = useMemo(
    () => buildExpertHelpIssueDraft(props.locale, resolvedTopic) ?? "",
    [props.locale, resolvedTopic],
  );
  return (
    <ExpertHelpFormFields
      key={`${props.locale}-${resolvedTopic ?? "__no_topic__"}`}
      {...props}
      initialIssue={initialIssue}
      resolvedTopic={resolvedTopic}
    />
  );
}

function FormSkeleton() {
  return (
    <Card className="animate-pulse shadow-xl shadow-blue-100/50">
      <div className="h-40 rounded-2xl bg-slate-100" />
      <div className="mt-5 h-32 rounded-2xl bg-slate-100" />
      <div className="mt-6 h-12 rounded-2xl bg-slate-200" />
    </Card>
  );
}

export function ExpertHelpForm(props: ExpertHelpFormProps) {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <ExpertHelpFormWithTopic {...props} />
    </Suspense>
  );
}
