import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

export default function TermsPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-cream text-on-background">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">
            {t('terms')}
          </h1>
          <div className="prose-sm text-on-surface/80 leading-relaxed space-y-6">
            <p>
              Welcome to KarniDyali. By using the app and website, you agree to
              these terms.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Eligibility
            </h2>
            <p>
              You must be at least 13 years old to create an account. The app is
              intended for shop owners and small wholesalers in Morocco.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Subscription
            </h2>
            <p>
              The app is free for up to 20 customers. Beyond that, a monthly or
              yearly subscription applies, billed through Apple App Store or
              Google Play (mobile) or Stripe (web). You may cancel anytime.
              You're never locked out of your existing data.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Your data
            </h2>
            <p>
              You own your data. You can export it as JSON or delete your
              account at any time from the app settings.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              No warranty
            </h2>
            <p>
              The app is provided 'as is'. We do not guarantee uninterrupted
              service, especially given unreliable internet in some areas. The
              offline-first design ensures you can keep recording debts offline.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Contact
            </h2>
            <p>
              hello@karnidyali.com
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
