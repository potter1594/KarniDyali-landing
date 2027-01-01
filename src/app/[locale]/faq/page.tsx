import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

const faqs = [
  { qKey: 'faqQ1', aKey: 'faqA1' },
  { qKey: 'faqQ2', aKey: 'faqA2' },
  { qKey: 'faqQ3', aKey: 'faqA3' },
  { qKey: 'faqQ4', aKey: 'faqA4' },
  { qKey: 'faqQ5', aKey: 'faqA5' },
];

export default function FAQPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const [open, setOpen] = React.useState<number | null>(null);

  return (
    <div className="min-h-screen bg-cream text-on-background">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-8">
            {t('faqTitle')}
          </h2>
          <div className="space-y-3">
            {faqs.map(({ qKey, aKey }, i) => {
              const isOpen = open === i;
              return (
                <div key={qKey} className="bg-surfaceWhite rounded-xl border border-dividerGrey overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-4 bg-transparent border-none text-left"
                  >
                    <h3 className={`font-bold text-lg ${isOpen ? 'text-brand-orange' : 'text-on-background'}`}>
                      {t(qKey)}
                    </h3>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-brand-orange" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-on-surface/50" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-sm text-on-surface/70 leading-relaxed border-t border-dividerGrey">
                      {t(aKey)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
