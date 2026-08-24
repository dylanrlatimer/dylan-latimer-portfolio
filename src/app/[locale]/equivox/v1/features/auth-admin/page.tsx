import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1AuthAdminPage from '@/features/equivox/components/v1/features/EquivoxV1AuthAdminPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('equivox.features.auth-admin.title'),
    description: t('equivox.features.auth-admin.description'),
  };
}

export default function EquivoxV1AuthAdminPageEntry() {
  return <EquivoxV1AuthAdminPage />;
}
