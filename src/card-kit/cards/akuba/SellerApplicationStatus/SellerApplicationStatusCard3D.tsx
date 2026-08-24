'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { SellerApplicationStatusMock } from './SellerApplicationStatusSections';
import { config } from './config';
import styles from './SellerApplicationStatusCard3D.module.css';

export default function SellerApplicationStatusCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <SellerApplicationStatusMock />
      </div>
    </AkubaShell3D>
  );
}
