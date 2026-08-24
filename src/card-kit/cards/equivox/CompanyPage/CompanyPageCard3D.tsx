'use client';

import type { Card3DProps } from '../../../core/contract';
import { EquivoxShell3D } from '../../../projects/shells';
import { ChartMock, CompanyHeaderMock, LatestNewsMock, OwnershipMock, TabsMock, Top5IssuesEmptyMock } from './CompanyPageSections';
import { config } from './config';
import styles from './CompanyPageCard3D.module.css';

export default function CompanyPageCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <CompanyHeaderMock />
        <TabsMock />
        <div className={styles.overviewGrid}>
          <div className={styles.gridCell}>
            <ChartMock />
          </div>
          <div className={styles.gridCell}>
            <Top5IssuesEmptyMock />
          </div>
          <div className={styles.gridCell}>
            <LatestNewsMock />
          </div>
          <div className={styles.gridCell}>
            <OwnershipMock />
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
