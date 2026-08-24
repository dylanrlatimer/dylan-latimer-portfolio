import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import AkubaModerationPage from '@/features/akuba/components/features/AkubaModerationPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('akuba.features.moderation.title'),
    description: t('akuba.features.moderation.description'),
  };
}

export default function AkubaModerationPageEntry() {
  return <AkubaModerationPage />;
}
