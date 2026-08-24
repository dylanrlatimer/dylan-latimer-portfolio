'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { SellerApplicationFormMock } from './SellerApplicationFormSections';
import { config } from './config';
import styles from './SellerApplicationFormCard3D.module.css';

export default function SellerApplicationFormCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <SellerApplicationFormMock />
      </div>
    </AkubaShell3D>
  );
}
