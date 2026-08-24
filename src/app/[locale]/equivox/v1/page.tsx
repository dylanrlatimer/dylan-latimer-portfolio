import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1Page from '@/features/equivox/components/v1/equivox-v1-page/EquivoxV1Page';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('equivox.landing.title'),
    description: t('equivox.landing.description'),
    robots: { index: true, follow: true },
  };
}

export default function EquivoxV1PageEntry() {
  return <EquivoxV1Page />;
}
