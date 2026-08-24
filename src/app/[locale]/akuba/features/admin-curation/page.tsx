import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaAdminCurationPage from '@/features/akuba/components/features/AkubaAdminCurationPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.admin-curation.title'),
    description: t('akuba.features.admin-curation.description'),
  };
}

export default function AkubaAdminCurationPageEntry() {
  return <AkubaAdminCurationPage />;
}
