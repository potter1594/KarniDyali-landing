import { useTranslations } from 'next-intl';
import { Mail, Phone, Globe, Instagram, Twitter } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

export default function ContactPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-cream text-on-background">
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
              {t('contactTitle')}
            </h2>
            <p className="text-lg text-on-surface/80">{t('contactSubtitle')}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-on-background">Email</p>
                  <a
                    href="mailto:hello@karnidyali.com"
                    className="text-on-surface/70 hover:text-brand-orange transition"
                  >
                    hello@karnidyali.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-on-background">WhatsApp</p>
                  <a
                    href="https://wa.me/212600000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface/70 hover:text-brand-orange transition"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-on-background">Website</p>
                  <a
                    href="https://karnidyali.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface/70 hover:text-brand-orange transition"
                  >
                    karnidyali.com
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-semibold text-on-background">Follow us</p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/KarniDyali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-backgroundCream flex items-center justify-center text-brand-orange hover:bg-brand-orange hover:text-white transition"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://twitter.com/KarniDyali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-backgroundCream flex items-center justify-center text-brand-orange hover:bg-brand-orange hover:text-white transition"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
