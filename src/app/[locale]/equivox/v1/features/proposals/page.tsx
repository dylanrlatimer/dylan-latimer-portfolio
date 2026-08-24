import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import EquivoxV1ProposalsPage from '@/features/equivox/components/v1/features/EquivoxV1ProposalsPage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('equivox.features.proposals.title'),
    description: t('equivox.features.proposals.description'),
  };
}

export default function EquivoxV1ProposalsPageEntry() {
  return <EquivoxV1ProposalsPage />;
}
