'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { MediaIcon } from '../../../icons/equivox';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { EquivoxShell3D } from '../../../projects/shells';
import { DraftTextMock, PollComposerMock } from './TimelineComposerSections';
import { config } from './config';
import { TIMELINE_COMPOSER_USER_ID } from './mockData';
import styles from './TimelineComposerCard3D.module.css';

export default function TimelineComposerCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'timeline-composer');

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={`${styles.composerShell} card`}>
          <div className={styles.headerRow}>
            <h3 className={styles.title}>{t('TimelineComposerCard3D.title')}</h3>
            <span className={styles.draftBadge}>{t('TimelineComposerCard3D.draftBadge')}</span>
          </div>

          <div className={styles.composerBody}>
            <div className={styles.avatarCol}>
              <MockAvatar userId={TIMELINE_COMPOSER_USER_ID} size={42} className={styles.avatar} />
            </div>

            <div className={styles.editorCol}>
              <DraftTextMock />
              <PollComposerMock />

              <div className={styles.toolbar} aria-hidden>
                <div className={styles.leftTools}>
                  <button type='button' className={`btn btnHollow ${styles.mediaButton}`} tabIndex={-1}>
                    <MediaIcon size={16} />
                  </button>
                  <button type='button' className={`btn btnHollow ${styles.toolButton}`} tabIndex={-1}>
                    {t('TimelineComposerCard3D.pollButton')}
                  </button>
                  <button type='button' className={`btn btnHollow ${styles.toolButton}`} tabIndex={-1}>
                    {t('TimelineComposerCard3D.proposalButton')}
                  </button>
                </div>
                <div className={styles.rightTools}>
                  <span className={styles.charMeta}>{t('TimelineComposerCard3D.charMeta')}</span>
                  <button type='button' className={`btn btnGradient ${styles.postButton}`} tabIndex={-1}>
                    <span className={`btnGradientInner ${styles.postButtonInner}`}>{t('TimelineComposerCard3D.postButton')}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
