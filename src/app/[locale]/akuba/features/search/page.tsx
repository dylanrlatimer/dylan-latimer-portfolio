import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaSearchPage from '@/features/akuba/components/features/AkubaSearchPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.search.title'),
    description: t('akuba.features.search.description'),
  };
}

export default function AkubaSearchPageEntry() {
  return <AkubaSearchPage />;
}
