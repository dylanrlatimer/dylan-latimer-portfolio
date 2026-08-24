'use client';

import { useRef } from 'react';
import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { ProductBuilderPanelMock, ProductListPanelMock } from './SellerDashboardProductsSections';
import { config } from './config';
import styles from './SellerDashboardProductsCard3D.module.css';

export default function SellerDashboardProductsCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={styles.splitView} aria-hidden>
          <ProductListPanelMock />
          <ProductBuilderPanelMock scrollRef={scrollRef} />
        </div>
      </div>
    </AkubaShell3D>
  );
}
