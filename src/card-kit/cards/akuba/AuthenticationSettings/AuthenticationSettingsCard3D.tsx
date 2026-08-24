'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { AuthenticationSettingsMock } from './AuthenticationSettingsSections';
import { config } from './config';
import styles from './AuthenticationSettingsCard3D.module.css';

export default function AuthenticationSettingsCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <AuthenticationSettingsMock />
      </div>
    </AkubaShell3D>
  );
}
