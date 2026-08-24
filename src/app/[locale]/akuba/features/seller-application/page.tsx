import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaSellerApplicationPage from '@/features/akuba/components/features/AkubaSellerApplicationPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.seller-application.title'),
    description: t('akuba.features.seller-application.description'),
  };
}

export default function AkubaSellerApplicationPageEntry() {
  return <AkubaSellerApplicationPage />;
}
