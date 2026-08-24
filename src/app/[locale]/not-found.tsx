import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import styles from './not-found.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'NotFound' });
  return {
    title: t('title'),
    robots: { index: false, follow: true },
  };
}

export default async function NotFound() {
  const t = await getTranslations('NotFound');

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>{t('heading')}</h1>
    </main>
  );
}
