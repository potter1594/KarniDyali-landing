import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Check, Crown, RefreshCcw } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

const plans = [
  {
    nameKey: 'pricingFree',
    descKey: 'pricingFreeDesc',
    price: 'Free',
    period: '',
    features: ['Up to 20 customers', 'Record debts & payments', 'Customer history', 'PDF statements', 'WhatsApp sharing'],
    popular: false,
    color: 'border-borderGrey',
  },
  {
    nameKey: 'pricingPaid',
    descKey: 'pricingPaidDesc',
    price: '49 DH',
    period: '/ month',
    features: ['Unlimited customers', 'Everything in Free', 'Credit limits', 'Automatic backup', 'PIN lock', 'Data export'],
    popular: true,
    color: 'border-brand-orange bg-brand-orange/5',
  },
  {
    nameKey: 'pricingYearly',
    descKey: 'pricingYearlyDesc',
    price: '490 DH',
    period: '/ year',
    features: ['Unlimited customers', 'Everything in Monthly', 'Two months free', 'Credit limits', 'Automatic backup', 'Data export'],
    popular: false,
    color: 'border-borderGrey',
  },
];

export default function PricingPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-cream text-on-background">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
            {t('pricing')}
          </h2>
          <p className="text-lg text-on-surface/80 max-w-lg mx-auto leading-relaxed">
            Free up to 20 customers. Then a low monthly or yearly subscription.
            You're never locked out of your own data.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.nameKey}
              className={`p-8 rounded-2xl border flex flex-col relative ${plan.color} ${plan.popular ? 'ring-2 ring-brand-orange scale-105 z-10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full">
                  Popular
                </div>
              )}
              <h3 className="text-lg font-bold text-on-background mb-2">
                {t(plan.nameKey)}
              </h3>
              <p className="text-on-surface/60 text-sm mb-6">{t(plan.descKey)}</p>
              <div className="mb-8">
                <span className="text-4xl font-extrabold text-on-background">{plan.price}</span>
                <span className="text-on-surface/60">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-on-surface/80">
                    <Check className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/download"
                className={`w-full py-4 rounded-xl font-bold text-lg transition ${
                  plan.popular
                    ? 'bg-brand-orange text-white hover:bg-brand-orange-dark'
                    : 'bg-white border border-dividerGrey text-brand-orange hover:bg-brand-orange/5'
                }`}
              >
                {plan.popular ? 'Get started' : 'Choose'}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 px-8 py-12 rounded-2xl bg-brand-orange/5 border border-brand-orange/20 text-center">
          <h3 className="text-xl font-bold text-on-background mb-2">
            {t('noLockout')}
          </h3>
          <p className="text-on-surface/70 text-sm max-w-xl mx-auto">
            Export your data as JSON or delete your account anytime — even on
            the free plan.
          </p>
        </div>
      </section>
    </div>
  );
}
