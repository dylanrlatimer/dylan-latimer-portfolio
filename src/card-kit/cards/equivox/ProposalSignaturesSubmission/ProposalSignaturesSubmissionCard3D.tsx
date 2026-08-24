'use client';

import type { Card3DProps } from '../../../core/contract';
import { EquivoxShell3D } from '../../../projects/shells';
import { FollowUpDashboardMock, SubmissionStatusMock, SubmittedDraftMock } from './ProposalSignaturesSections';
import { config } from './config';
import styles from './ProposalSignaturesSubmissionCard3D.module.css';

export default function ProposalSignaturesSubmissionCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.container}>
        <SubmissionStatusMock />
        <SubmittedDraftMock />
        <FollowUpDashboardMock />
      </div>
    </EquivoxShell3D>
  );
}
