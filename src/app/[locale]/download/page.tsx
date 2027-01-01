import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Download, Apple, Android, Check } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

export default function DownloadPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-cream text-on-background">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
            {t('downloadApp')}
          </h1>
          <p className="text-lg text-on-surface/80 mb-10">
            Record debts faster than paper. Available for Android and iOS.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-16">
            <Link
              href="https://apps.apple.com/app/karnidyali"
              className="flex items-center justify-center gap-3 px-6 py-5 bg-white border-2 border-brand-orange rounded-2xl text-brand-orange font-bold text-lg hover:bg-brand-orange/5 transition"
            >
              <Apple size={24} />
              <span>App Store</span>
            </Link>
            <Link
              href="https://play.google.com/store/apps/details?id=com.karnidyali.app"
              className="flex items-center justify-center gap-3 px-6 py-5 bg-white border-2 border-brand-orange rounded-2xl text-brand-orange font-bold text-lg hover:bg-brand-orange/5 transition"
            >
              <Android size={24} />
              <span>Google Play</span>
            </Link>
          </div>

          <div className="space-y-4 text-left text-on-surface/80 text-sm">
            <div className="flex items-center gap-3">
              <Check className="w-5 h-5 text-brand-green" />
              <span>Works offline — syncs when back online</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="w-5 h-5 text-brand-green" />
              <span>Arabic (RTL), French, English</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="w-5 h-5 text-brand-green" />
              <span>Free up to 20 customers</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="w-5 h-5 text-brand-green" />
              <span>PIN lock, backup, export, delete</span>
            </div>
          </div>

          <div className="mt-12 text-xs text-on-surface/50">
            Coming soon on web. Not available on desktop yet.
          </div>
        </div>
      </section>
    </div>
  );
}
