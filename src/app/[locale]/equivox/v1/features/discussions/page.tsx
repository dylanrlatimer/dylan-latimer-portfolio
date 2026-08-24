import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1DiscussionsPage from '@/features/equivox/components/v1/features/EquivoxV1DiscussionsPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('equivox.features.discussions.title'),
    description: t('equivox.features.discussions.description'),
  };
}

export default function EquivoxV1DiscussionsPageEntry() {
  return <EquivoxV1DiscussionsPage />;
}
