import { Trans, useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, Phone, Send, FileText, ShieldCheck } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

export default function HomePage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <div className="min-h-screen bg-cream text-on-background">
      {/* Hero */}
      <section className="px-6 py-12 md:px-12 md:py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-on-background mb-6">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-xl text-on-surface max-w-2xl mx-auto mb-10 leading-relaxed">
          {t('heroSubtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/download"
            className="group relative inline-flex items-center justify-center px-8 py-4 bg-brand-orange text-white font-bold rounded-xl text-lg shadow hover:bg-brand-orange-dark transition"
          >
            {t('heroCta')} <ArrowRight className="ml-2 -mt-0.5 group-hover:translate-x-1 transition" size={20} />
          </Link>
          <Link
            href="/features"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-orange text-brand-orange font-bold rounded-xl text-lg hover:bg-brand-orange/10 transition"
          >
            {t('features')}
          </Link>
        </div>
      </section>

      {/* Trust / platforms */}
      <section className="px-6 py-12 border-y border-dividerGrey bg-surfaceWhite">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-on-background mb-10 text-center">
            Built for Moroccan shops
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-backgroundCream border border-dividerGrey">
              <Phone className="w-10 h-10 text-brand-orange mb-4" />
              <h3 className="text-lg font-bold mb-2">Phone + OTP</h3>
              <p className="text-on-surface/70 leading-relaxed">
                Sign up with your Moroccan phone number and a one-time code. No email, no password.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-backgroundCream border border-dividerGrey">
              <ShieldCheck className="w-10 h-10 text-brand-green mb-4" />
              <h3 className="text-lg font-bold mb-2">PIN lock</h3>
              <p className="text-on-surface/70 leading-relaxed">
                Protect your shop's data with a 6-digit PIN. Optional biometric on supported phones.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-backgroundCream border border-dividerGrey">
              <Send className="w-10 h-10 text-brand-orange mb-4" />
              <h3 className="text-lg font-bold mb-2">WhatsApp sharing</h3>
              <p className="text-on-surface/70 leading-relaxed">
                Send a prefilled balance reminder via wa.me in Darija, French, or Arabic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-on-background mb-4">
            {t('ctaTitle')}
          </h2>
          <p className="text-lg text-on-surface mb-8">
            {t('ctaSubtitle')}
          </p>
          <Link
            href="/download"
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-orange text-white font-bold rounded-xl text-lg shadow hover:bg-brand-orange-dark transition"
          >
            {t('ctaButton')} <ArrowRight className="ml-2 -mt-0.5 size={20}" />
          </Link>
        </div>
      </section>
    </div>
  );
}
