'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { ReportModalMock } from './ModerationReportSections';
import { config } from './config';
import styles from './ModerationReportCard3D.module.css';

export default function ModerationReportCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <ReportModalMock />
      </div>
    </AkubaShell3D>
  );
}
