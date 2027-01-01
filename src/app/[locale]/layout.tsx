import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Locale } from '@/i18n';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'KarniDyali',
  description: 'Digital credit notebook for small shops in Morocco',
};

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const isRtl = params.locale === 'ar';
  return (
    <html lang={params.locale} dir={isRtl ? 'rtl' : 'ltr'}>
      <body className={`${inter.variable} font-cairo antialiased`}>
        <Navbar locale={params.locale} />
        <main>{children}</main>
        <Footer locale={params.locale} />
      </body>
    </html>
  );
}
