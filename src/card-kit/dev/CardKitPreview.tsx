'use client';

import { useState } from 'react';
import type { CardKitCardEntry } from '@/card-kit/manifest';

type CardKitPreviewProps = {
  card: CardKitCardEntry;
};

export function CardKitPreview({ card }: CardKitPreviewProps) {
  const [animateIn, setAnimateIn] = useState(true);
  const [borderUnlocked, setBorderUnlocked] = useState(false);
  const is3d = card.kind === '3d';
  const Card = card.component;

  return (
    <div className='flex min-h-screen flex-col bg-background text-foreground'>
      <header className='border-b border-border px-6 py-4'>
        <div className='mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4'>
          <div>
            <p className='m-0 text-xs font-medium uppercase tracking-wide text-sky-400'>Card Kit Preview</p>
            <h1 className='m-0 mt-1 text-xl font-semibold'>{card.label}</h1>
            <p className='m-0 mt-1 text-sm text-muted-foreground'>kind: {card.kind}</p>
          </div>
          <div className='flex flex-wrap items-center gap-3 text-sm'>
            <label className='inline-flex items-center gap-2'>
              <input type='checkbox' checked={animateIn} onChange={(e) => setAnimateIn(e.target.checked)} />
              animateIn
            </label>
            {is3d ? (
              <label className='inline-flex items-center gap-2'>
                <input type='checkbox' checked={borderUnlocked} onChange={(e) => setBorderUnlocked(e.target.checked)} />
                borderUnlocked
              </label>
            ) : null}
          </div>
        </div>
      </header>

      <main className='mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-10'>
        <section className='rounded-2xl border border-border bg-card p-6 md:p-10'>
          {is3d ? (
            <Card animateIn={animateIn} borderUnlocked={borderUnlocked} />
          ) : (
            <Card animateIn={animateIn} />
          )}
        </section>

        <p className='m-0 text-sm text-muted-foreground'>
          Toggle props above to verify shell behavior. Geometry is controlled by the card&apos;s{' '}
          <code>{is3d ? 'config.ts' : 'miniConfig.ts'}</code>.
        </p>
      </main>
    </div>
  );
}
