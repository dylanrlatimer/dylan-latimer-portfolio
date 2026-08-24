import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1TimelinePage from '@/features/equivox/components/v1/features/EquivoxV1TimelinePage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('equivox.features.timeline.title'),
    description: t('equivox.features.timeline.description'),
  };
}

export default function EquivoxV1TimelinePageEntry() {
  return <EquivoxV1TimelinePage />;
}
