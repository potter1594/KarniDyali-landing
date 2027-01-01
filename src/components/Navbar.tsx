import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { Menu, X, Phone, ArrowRight, Globe } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/i18n';
import { locales } from '@/i18n';

const LABELS: Record<Locale, string> = {
  ar: 'العربية',
  fr: 'Français',
  en: 'English',
};

const NAV_KEYS = ['features', 'pricing', 'faq', 'contact'] as const;

export function Navbar({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur border-b border-dividerGrey z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center text-white font-bold text-xs">
              K
            </div>
            <span className="font-bold text-xl tracking-tight text-on-background">
              KarniDyali
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_KEYS.map((key) => (
              <Link
                key={key}
                href={`/${locale}/${key}`}
                className={`text-on-surface/70 hover:text-brand-orange transition ${
                  pathname === `/${locale}/${key}`
                    ? 'text-brand-orange font-bold'
                    : ''
                }`}
              >
                {t(key)}
              </Link>
            ))}
            <Link
              href={`/${locale}/download`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange text-white text-sm font-bold rounded-xl hover:bg-brand-orange-dark transition"
            >
              {t('downloadApp')} <ArrowRight size={14} className="-mt-0.5" />
            </Link>
          </div>

          {/* Language switcher (mobile + desktop) */}
          <div className="flex items-center gap-3">
            <select
              value={currentLocale}
              onChange={(e) => router.push(`/${e.target.value}${pathname}`)}
              className="bg-transparent border-none text-sm font-medium text-on-surface cursor-pointer appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF'%3e%3cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3e%3c/svg%3e")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: isRtl ? 'left 0.5rem center' : 'right 0.5rem center',
                backgroundSize: '1em',
                paddingRight: isRtl ? '0.5rem' : '2.5rem',
                paddingLeft: isRtl ? '2.5rem' : '0.5rem',
              }}
            >
              {locales.map((l) => (
                <option key={l} value={l}>
                  {LABELS[l]}
                </option>
              ))}
            </select>

            <button
              className="md:hidden p-2 text-on-surface/70 hover:text-brand-orange"
              onClick={() => {}}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
