import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1HoldingsPage from '@/features/equivox/components/v1/features/EquivoxV1HoldingsPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('equivox.features.holdings.title'),
    description: t('equivox.features.holdings.description'),
  };
}

export default function EquivoxV1HoldingsPageEntry() {
  return <EquivoxV1HoldingsPage />;
}
