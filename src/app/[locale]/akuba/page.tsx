import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaPage from '@/features/akuba/components/akuba-page/AkubaPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('akuba.landing.title'),
    description: t('akuba.landing.description'),
    robots: { index: true, follow: true },
  };
}

export default function AkubaPageEntry() {
  return <AkubaPage />;
}
