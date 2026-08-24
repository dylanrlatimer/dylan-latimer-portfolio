'use client';

import type { ReactNode } from 'react';
import s from './EquivoxV1CardSpotlight.module.css';

/** Card mount only — no ambient glow or grid (v2 feature pages). */
export default function EquivoxV1CardSpotlight({ children }: { children: ReactNode }) {
  return <div className={s.cardMount}>{children}</div>;
}
