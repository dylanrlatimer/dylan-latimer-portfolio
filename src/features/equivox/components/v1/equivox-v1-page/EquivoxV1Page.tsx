'use client';

import { PageShell } from '@/common/ui/PageShell';
import Footer from '@/features/home/components/Footer';
import EquivoxV1Hero from './EquivoxV1Hero';
import EquivoxV1FeaturesSection from './EquivoxV1FeaturesSection';

export default function EquivoxV1Page() {
  return (
    <PageShell variant='home'>
      <main id='main-content' className='page-main-gutter pb-16'>
        <EquivoxV1Hero />
        <EquivoxV1FeaturesSection />
      </main>

      <Footer />
    </PageShell>
  );
}
