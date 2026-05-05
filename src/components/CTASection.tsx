import { dictionary } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { LinkButton } from "./ui/Button";
import { WhatsAppButton } from "./ui/WhatsAppButton";

type CTASectionProps = {
  locale: Locale;
  title?: string;
  subtitle?: string;
};

export function CTASection({ locale, title, subtitle }: CTASectionProps) {
  const copy = dictionary[locale];

  return (
    <section className="bg-slate-50 border-y border-slate-200 py-24 text-slate-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.03),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-black tracking-tight sm:text-5xl text-slate-950">
          {title || copy.home.expertTitle}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          {subtitle || copy.home.expertSubtitle}
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <LinkButton
            href={`/${locale}/expert-help`}
            variant="accent"
            size="lg"
            className="w-full sm:w-auto"
          >
            {copy.nav.expertHelp}
          </LinkButton>
          <WhatsAppButton locale={locale} size="lg" className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
