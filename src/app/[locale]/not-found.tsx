import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n';

export default function NotFound({
  params,
}: {
  params: { locale: Locale };
}) {
  const t = useTranslations();
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-6">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold text-brand-orange">404</h1>
        <p className="text-2xl font-bold text-on-background mb-4">Page not found</p>
        <Link href={`/${params.locale}`} className="text-brand-orange hover:underline">
          Back home
        </Link>
      </div>
    </div>
  );
}
