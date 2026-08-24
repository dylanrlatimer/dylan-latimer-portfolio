'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { AuthenticationFlowMock } from './AuthenticationFlowSections';
import { config } from './config';
import styles from './AuthenticationFlowCard3D.module.css';

export default function AuthenticationFlowCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <AuthenticationFlowMock />
      </div>
    </AkubaShell3D>
  );
}
