import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { Mail, Phone, Globe, Instagram, Twitter } from 'lucide-react';
import { Locale } from '@/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations('Footer');
  const currentLocale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <footer className="bg-surfaceWhite border-t border-dividerGrey">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-brand-orange rounded-lg flex items-center justify-center text-white font-bold text-xs">K</div>
              <span className="font-bold text-lg tracking-tight text-on-background">KarniDyali</span>
            </div>
            <p className="text-on-surface/70 text-sm leading-relaxed max-w-xs">
              Digital credit notebook for small shops in Morocco.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/KarniDyali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-backgroundCream text-brand-orange hover:bg-brand-orange hover:text-white transition"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com/KarniDyali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-backgroundCream text-brand-orange hover:bg-brand-orange hover:text-white transition"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-on-background mb-4">{t('product')}</h4>
            <ul className="space-y-3 text-sm text-on-surface/70">
              <li><Link href={`/${locale}/features`}>{t('features')}</Link></li>
              <li><Link href={`/${locale}/pricing`}>{t('pricing')}</Link></li>
              <li><Link href={`/${locale}/download`}>{t('downloadApp')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-on-background mb-4">{t('legal')}</h4>
            <ul className="space-y-3 text-sm text-on-surface/70">
              <li><Link href={`/${locale}/privacy`}>{t('privacy')}</Link></li>
              <li><Link href={`/${locale}/terms`}>{t('terms')}</Link></li>
              <li><Link href={`/${locale}/faq`}>{t('faq')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-on-background mb-4">{t('contact')}</h4>
            <ul className="space-y-3 text-sm text-on-surface/70">
              <li className="flex items-center gap-3">
                <Mail size={16} />
                <a href="mailto:hello@karnidyali.com" className="hover:text-brand-orange transition">hello@karnidyali.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} />
                <a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition">WhatsApp</a>
              </li>
              <li className="flex items-center gap-3">
                <Globe size={16} />
                <span className="hover:text-brand-orange transition">karnidyali.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dividerGrey pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-on-surface/60">
          <p>{t('rights')}</p>
          <div className="flex gap-6">
            <span>{t('domains')}</span>
            <span className="font-mono text-xs">{t('handle')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
