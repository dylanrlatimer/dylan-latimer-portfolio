'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { ModerationDetailPanelMock, ModerationListPanelMock } from './ModerationInboxSections';
import { config } from './config';
import styles from './ModerationInboxCard3D.module.css';

export default function ModerationInboxCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={styles.splitView} aria-hidden>
          <ModerationListPanelMock />
          <ModerationDetailPanelMock />
        </div>
      </div>
    </AkubaShell3D>
  );
}
