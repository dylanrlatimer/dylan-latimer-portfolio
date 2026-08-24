'use client';

import type { Card3DProps } from '../../../core/contract';
import { EquivoxShell3D } from '../../../projects/shells';
import { CompanyCardMock, GeneralIdeaCardMock, PhaseBarMock, SupportCardMock } from './ProposalSupportSections';
import { config } from './config';
import styles from './ProposalSupportCard3D.module.css';

export default function ProposalSupportCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <PhaseBarMock />
        <GeneralIdeaCardMock />
        <div className={styles.topRow}>
          <SupportCardMock />
          <CompanyCardMock />
        </div>
      </div>
    </EquivoxShell3D>
  );
}
