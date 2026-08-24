import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1MarketDataPage from '@/features/equivox/components/v1/features/EquivoxV1MarketDataPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('equivox.features.market-data.title'),
    description: t('equivox.features.market-data.description'),
  };
}

export default function EquivoxV1MarketDataPageEntry() {
  return <EquivoxV1MarketDataPage />;
}
