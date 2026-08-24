'use client';

import { useRef } from 'react';
import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { CategoryBuilderPanelMock, CategoryListPanelMock } from './AdminDashboardCategoriesSections';
import { config } from './config';
import styles from './AdminDashboardCategoriesCard3D.module.css';

export default function AdminDashboardCategoriesCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={styles.splitView} aria-hidden>
          <CategoryListPanelMock />
          <CategoryBuilderPanelMock scrollRef={scrollRef} />
        </div>
      </div>
    </AkubaShell3D>
  );
}
