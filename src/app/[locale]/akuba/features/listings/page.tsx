import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaListingsPage from '@/features/akuba/components/features/AkubaListingsPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.listings.title'),
    description: t('akuba.features.listings.description'),
  };
}

export default function AkubaListingsPageEntry() {
  return <AkubaListingsPage />;
}
