import type { Metadata, Viewport } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import localFont from 'next/font/local';
import ClientLayout from '../ClientLayout';
import { LOCALE_OPEN_GRAPH } from '@/i18n/locales';
import { routing } from '@/i18n/routing';
import '../globals.css';

const archivo = localFont({
  src: '../fonts/Archivo-VariableFont_wdth,wght.woff2',
  variable: '--font-archivo',
  weight: '100 900',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../fonts/JetBrainsMono[wght].woff2',
  variable: '--font-jetbrains-mono',
  weight: '100 800',
  display: 'swap',
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

function assertValidLocale(locale: string): asserts locale is (typeof routing.locales)[number] {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<LayoutProps, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  assertValidLocale(locale);

  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://www.dylanlatimer.ca';

  return {
    title: {
      template: '%s | Dylan Latimer',
      default: t('defaultTitle'),
    },
    description: t('defaultDescription'),
    metadataBase: new URL(baseUrl),
    keywords: t.raw('keywords') as string[],
    authors: [{ name: 'Dylan Latimer' }],
    creator: 'Dylan Latimer',
    publisher: 'Dylan Latimer',
    applicationName: 'Dylan Latimer Portfolio',
    category: 'Development',
    robots: { index: false, follow: true },
    openGraph: {
      title: t('ogTitle'),
      description: t('defaultDescription'),
      url: baseUrl,
      siteName: 'Dylan Latimer',
      type: 'website',
      locale: LOCALE_OPEN_GRAPH[locale],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: t('ogImageAlt') }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('defaultDescription'),
      images: ['/og-image.png'],
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#020202',
};

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  assertValidLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${archivo.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className='antialiased'>
        <div id='page-loader' aria-hidden='true'>
          <div id='page-loader-bar' />
        </div>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ClientLayout>{children}</ClientLayout>
        </NextIntlClientProvider>
        <div id='toast-root' />
        <Analytics />
      </body>
    </html>
  );
}
