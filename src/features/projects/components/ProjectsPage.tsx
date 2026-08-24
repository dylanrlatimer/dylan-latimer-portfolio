'use client';

import { PageShell } from '@/common/ui/PageShell';
import Footer from '@/features/home/components/Footer';
import ProjectsHero from './ProjectsHero';
import ProjectsGrid from './ProjectsGrid';

// TODO: Once we add the third project, make cards smaller so we have 3 columns. Thus, we can make images smaller and not have the zoom out on the Akuba cover.

export default function ProjectsPage() {
  return (
    <PageShell variant='home'>
      <main id='main-content' className='page-main-gutter pb-16'>
        <ProjectsHero />
        <ProjectsGrid />
      </main>

      <Footer />
    </PageShell>
  );
}
