'use client';

import { ReactNode } from 'react';
import QueryProvider from './QueryProvider';
import PageReadyGate from './PageReadyGate';
import Navigation from '@/features/home/components/Navigation';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <PageReadyGate />
      <Navigation />
      <div className='site-nav-spacer' aria-hidden='true' />
      {children}
    </QueryProvider>
  );
}
