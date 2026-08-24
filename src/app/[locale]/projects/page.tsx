import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ProjectsPage from '@/features/projects/components/ProjectsPage';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('projects.title'),
    description: t('projects.description'),
    robots: { index: true, follow: true },
  };
}

export default function ProjectsRoute() {
  return <ProjectsPage />;
}
