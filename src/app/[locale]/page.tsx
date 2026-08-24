import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import HomePage from '@/features/home/components/HomePage';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('defaultTitle'),
    description: t('defaultDescription'),
    robots: { index: true, follow: true },
  };
}

export default function HomePageEntry() {
  return (
    <>
      <link rel='preload' as='image' href='/images/hero.webp' type='image/webp' />
      <HomePage />
    </>
  );
}
