import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaAuthIdentityPage from '@/features/akuba/components/features/AkubaAuthIdentityPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.auth-identity.title'),
    description: t('akuba.features.auth-identity.description'),
  };
}

export default function AkubaAuthIdentityPageEntry() {
  return <AkubaAuthIdentityPage />;
}
