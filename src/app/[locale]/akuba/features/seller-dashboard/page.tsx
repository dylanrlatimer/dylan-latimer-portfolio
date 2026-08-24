import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaSellerDashboardPage from '@/features/akuba/components/features/AkubaSellerDashboardPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.seller-dashboard.title'),
    description: t('akuba.features.seller-dashboard.description'),
  };
}

export default function AkubaSellerDashboardPageEntry() {
  return <AkubaSellerDashboardPage />;
}
