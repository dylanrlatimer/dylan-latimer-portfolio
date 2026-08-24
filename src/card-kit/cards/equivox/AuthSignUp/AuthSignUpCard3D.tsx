'use client';

import type { Card3DProps } from '../../../core/contract';
import { EquivoxShell3D } from '../../../projects/shells';
import { AuthSignUpFormMock } from './AuthSignUpSections';
import { config } from './config';
import styles from './AuthSignUpCard3D.module.css';

export default function AuthSignUpCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={`${styles.modalCard} card`} aria-hidden>
          <AuthSignUpFormMock />
        </div>
      </div>
    </EquivoxShell3D>
  );
}
