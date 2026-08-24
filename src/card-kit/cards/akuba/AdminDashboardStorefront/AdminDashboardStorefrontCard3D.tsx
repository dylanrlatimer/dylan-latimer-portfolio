'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { AdminStorefrontMock } from './AdminDashboardStorefrontSections';
import { config } from './config';
import styles from './AdminDashboardStorefrontCard3D.module.css';

export default function AdminDashboardStorefrontCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <AdminStorefrontMock />
      </div>
    </AkubaShell3D>
  );
}
