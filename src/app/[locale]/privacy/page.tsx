import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

export default function PrivacyPage({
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
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">
            {t('privacy')}
          </h1>
          <div className="prose-sm text-on-surface/80 leading-relaxed space-y-6">
            <p>
              KarniDyali ('we', 'us') respects your privacy. This privacy notice
              explains what data we collect and why, in line with Morocco's Law
              09-08 (CNDP).
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              What we collect
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-on-surface/80">
              <li>Your phone number (for sign-in and OTP).</li>
              <li>Customer names and phone numbers you add.</li>
              <li>Debts and payments you record (amounts, dates, notes).</li>
              <li>Your language preference and PIN (stored locally).</li>
            </ul>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              What we do NOT collect
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-on-surface/80">
              <li>No location data.</li>
              <li>No contacts unless you opt in to import.</li>
              <li>No advertising IDs or analytics beyond essentials.</li>
              <li>No sale of your data to third parties.</li>
            </ul>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Where your data is stored
            </h2>
            <p>
              Data is stored locally on your phone first (offline-first). When
              you're online, it syncs to your private Supabase account. We never
              read your customers' data.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Your rights
            </h2>
            <p>
              You can export your data as JSON at any time, or delete your
              account and all associated data. Deleting your account permanently
              erases your profile, customers, and entries.
            </p>

            <h2 className="text-xl font-bold text-on-background mt-6 mb-2">
              Contact
            </h2>
            <p>
              Questions about this notice? Email{' '}
              <a href="mailto:privacy@karnidyali.com" className="text-brand-orange hover:underline">
                privacy@karnidyali.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
