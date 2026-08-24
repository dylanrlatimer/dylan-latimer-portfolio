'use client';

import { PageShell } from '@/common/ui/PageShell';
import Hero from './Hero';
import Projects from './Projects';
import Stack from './Stack';
import Equivox from './Equivox';
import Contact from './Contact';
import Footer from './Footer';

export default function HomePage() {
  return (
    <PageShell variant='home'>
      <main id='main-content'>
        <Hero />
        <Stack />
        <Projects />
        <Equivox />
        <Contact />
      </main>
      <Footer />
    </PageShell>
  );
}
