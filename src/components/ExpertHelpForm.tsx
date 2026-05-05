"use client";

import { FormEvent, useState } from "react";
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

type ExpertHelpFormProps = {
  locale: Locale;
};

type FormState = "idle" | "loading" | "success" | "error";

export function ExpertHelpForm({ locale }: ExpertHelpFormProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const labels = dictionary[locale].form;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("loading");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      city: formData.get("city") as string,
      urgency: formData.get("urgency") as string,
      issue: formData.get("issue") as string,
      locale,
    };

    try {
      const response = await fetch("/api/expert-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setFormState("error");
        return;
      }

      const data = await response.json();
      if (data.ok) {
        setFormState("success");
        event.currentTarget.reset();
      } else {
        setFormState("error");
      }
    } catch {
      // Network failure
      setFormState("error");
    }
  }

  return (
    <Card className="shadow-xl shadow-blue-100/70">
      <form onSubmit={handleSubmit}>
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
            disabled={formState === "loading" || formState === "success"}
          />
        </FormField>

        <Button
          type="submit"
          className="mt-6 w-full rounded-2xl"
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
            {labels.errorGeneric}
          </p>
        )}
      </form>
    </Card>
  );
}
