'use client';

import { PageShell } from '@/common/ui/PageShell';
import Footer from '@/features/home/components/Footer';
import '@/features/akuba/styles/akuba.tokens.css';
import AkubaHero from './AkubaHero';
import AkubaFeaturesSection from './AkubaFeaturesSection';

export default function AkubaPage() {
  return (
    <PageShell variant='akuba'>
      <main id='main-content' className='page-main-gutter pb-16'>
        <AkubaHero />
        <AkubaFeaturesSection />
      </main>

      <Footer />
    </PageShell>
  );
}
