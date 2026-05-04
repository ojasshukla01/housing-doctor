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
import type { Locale } from "@/lib/i18n";

type ExpertHelpFormProps = {
  locale: Locale;
};

const formLabels = {
  en: {
    name: "Your name",
    phone: "Phone or WhatsApp",
    city: "City",
    issue: "What do you need help with?",
    urgency: "Urgency",
    cityPlaceholder: "Mumbai, Thane, Kalyan...",
    urgencyOptions: ["General guidance", "Within 7 days", "Urgent"],
    submit: "Request guidance",
    success:
      "Request captured for demo. In the next phase this will send an email or save to a secure lead database.",
  },
  mr: {
    name: "तुमचे नाव",
    phone: "फोन किंवा WhatsApp",
    city: "शहर",
    issue: "तुम्हाला कोणत्या विषयात मदत हवी आहे?",
    urgency: "तातडी",
    cityPlaceholder: "मुंबई, ठाणे, कल्याण...",
    urgencyOptions: ["सामान्य मार्गदर्शन", "7 दिवसांत", "तातडीचे"],
    submit: "मार्गदर्शनाची विनंती करा",
    success:
      "डेमोसाठी विनंती नोंदली. पुढील टप्प्यात ईमेल पाठवला जाईल किंवा सुरक्षित लीड डेटाबेसमध्ये माहिती साठवली जाईल.",
  },
  hi: {
    name: "आपका नाम",
    phone: "फोन या WhatsApp",
    city: "शहर",
    issue: "आपको किस विषय में मदद चाहिए?",
    urgency: "तात्कालिकता",
    cityPlaceholder: "मुंबई, ठाणे, कल्याण...",
    urgencyOptions: ["सामान्य गाइडेंस", "7 दिनों के भीतर", "तुरंत"],
    submit: "गाइडेंस का अनुरोध करें",
    success:
      "डेमो के लिए अनुरोध दर्ज हुआ. अगले चरण में यह ईमेल भेजेगा या सुरक्षित लीड डेटाबेस में सेव होगा.",
  },
} satisfies Record<
  Locale,
  {
    name: string;
    phone: string;
    city: string;
    issue: string;
    urgency: string;
    cityPlaceholder: string;
    urgencyOptions: string[];
    submit: string;
    success: string;
  }
>;

export function ExpertHelpForm({ locale }: ExpertHelpFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const labels = formLabels[locale];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <Card className="shadow-xl shadow-amber-100/70">
      <form onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label={labels.name}>
          <TextInput
            name="name"
            required
          />
        </FormField>
        <FormField label={labels.phone}>
          <TextInput
            name="phone"
            required
          />
        </FormField>
        <FormField label={labels.city}>
          <TextInput
            name="city"
            required
            placeholder={labels.cityPlaceholder as string}
          />
        </FormField>
        <FormField label={labels.urgency}>
          <SelectInput name="urgency">
            {(labels.urgencyOptions as string[]).map((option) => (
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
        />
      </FormField>
      <Button type="submit" className="mt-6 w-full rounded-2xl" size="lg">
        {labels.submit}
      </Button>
      {submitted ? (
        <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          {labels.success}
        </p>
      ) : null}
      </form>
    </Card>
  );
}
