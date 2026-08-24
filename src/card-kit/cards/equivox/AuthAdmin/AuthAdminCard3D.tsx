'use client';

import type { Card3DProps } from '../../../core/contract';
import { EquivoxShell3D } from '../../../projects/shells';
import { AuthAdminContentMock, AuthAdminSidebarMock } from './AuthAdminSections';
import { config } from './config';
import styles from './AuthAdminCard3D.module.css';

export default function AuthAdminCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.surface}>
        <div className={styles.layout}>
          <AuthAdminSidebarMock />
          <AuthAdminContentMock />
        </div>
      </div>
    </EquivoxShell3D>
  );
}
