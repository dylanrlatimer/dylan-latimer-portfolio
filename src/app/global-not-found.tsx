import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import styles from './[locale]/not-found.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const locale = routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: 'NotFound' });
  return {
    title: t('title'),
    robots: { index: false, follow: true },
  };
}

export default async function GlobalNotFound() {
  const locale = routing.defaultLocale;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const t = await getTranslations({ locale, namespace: 'NotFound' });

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <main className={styles.container}>
            <h1 className={styles.title}>{t('heading')}</h1>
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
