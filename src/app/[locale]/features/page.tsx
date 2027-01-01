import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Phone, ShieldCheck, Send, FileText, Lock, CreditCard } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

const features = [
  {
    icon: Phone,
    titleKey: 'featureOffline',
    descKey: 'featureOfflineDesc',
  },
  {
    icon: ShieldCheck,
    titleKey: 'featureFast',
    descKey: 'featureFastDesc',
  },
  {
    icon: Send,
    titleKey: 'featureWhatsapp',
    descKey: 'featureWhatsappDesc',
  },
  {
    icon: FileText,
    titleKey: 'featurePdf',
    descKey: 'featurePdfDesc',
  },
  {
    icon: Lock,
    titleKey: 'featurePin',
    descKey: 'featurePinDesc',
  },
  {
    icon: CreditCard,
    titleKey: 'featureLimit',
    descKey: 'featureLimitDesc',
  },
];

export default function FeaturesPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <div className="min-h-screen bg-cream text-on-background">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
            {t('features')}
          </h2>
          <p className="text-lg text-on-surface/80 max-w-lg mx-auto leading-relaxed">
            Everything a hanout needs to manage customer credit — nothing more.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.titleKey}
              className="p-8 rounded-2xl bg-surfaceWhite border border-dividerGrey hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-6">
                <f.icon size={22} />
              </div>
              <h3 className="text-xl font-bold text-on-background mb-3">
                {t(f.titleKey)}
              </h3>
              <p className="text-on-surface/70 leading-relaxed text-sm">
                {t(f.descKey)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href={`/${locale}/download`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white font-bold rounded-xl text-lg hover:bg-brand-orange-dark transition"
          >
            {t('downloadApp')}
          </Link>
        </div>
      </section>
    </div>
  );
}
