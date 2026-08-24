import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaHomepagePage from '@/features/akuba/components/features/AkubaHomepagePage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.homepage.title'),
    description: t('akuba.features.homepage.description'),
  };
}

export default function AkubaHomepagePageEntry() {
  return <AkubaHomepagePage />;
}
