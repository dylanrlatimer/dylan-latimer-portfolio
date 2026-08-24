'use client';

import type { CardMiniProps } from '../../../core/contract';
import { cardKitRawScalar, useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { ChatIcon, HeartIcon, ShareIcon } from '../../../icons/equivox';
import { EquivoxShellFlat } from '../../../projects/shells';
import { miniConfig } from './miniConfig';
import styles from './DiscussionsTeaserCardMini.module.css';

const BODY_GHOST_WIDTHS = ['100%', '95%', '100%', '90%'];

export default function DiscussionsTeaserCardMini({ animateIn = true }: CardMiniProps) {
  const t = useCardKitCard('equivox', 'discussions-teaser');
  const threads = t.raw('DiscussionsTeaserCardMini.threads') as Array<{ username: string; timeAgo: string }>;

  return (
    <EquivoxShellFlat {...miniConfig} animateIn={animateIn}>
      <div className={styles.container}>
        <div className={`${styles.cardWrapper} ${styles.animatedWrapper} ${styles.animatedComponent}`}>
          <div className={styles.innerCard}>
            <div className={styles.header}>
              <h1 className={styles.title}>{t('DiscussionsTeaserCardMini.title')}</h1>
              <div className={styles.metaRow}>
                <span className={`${styles.gradientTextLink} ${styles.username}`}>{t('DiscussionsTeaserCardMini.username')}</span>
                <span className={styles.dotSeparator}>•</span>
                <span className={styles.timestamp}>{t('DiscussionsTeaserCardMini.timestamp')}</span>
              </div>
            </div>

            <div className={styles.bodyText}>
              <GhostLines
                widths={BODY_GHOST_WIDTHS}
                priorGhostLineCount={0}
                className={styles.discussionGhostStack}
                lineClassName={styles.homeDiscussionGhostLine}
              />
            </div>

            <div className={styles.actions}>
              <button type='button' className={styles.iconButton} aria-hidden tabIndex={-1}>
                <HeartIcon width={12} height={12} className={styles.icon} />
                <span>{cardKitRawScalar(t, 'DiscussionsTeaserCardMini.likeCount')}</span>
              </button>
              <div className={styles.threadButton}>
                <ChatIcon width={12} height={12} className={styles.icon} />
                <span>{cardKitRawScalar(t, 'DiscussionsTeaserCardMini.replyCount')}</span>
              </div>
              <button type='button' className={styles.iconButton} aria-hidden tabIndex={-1}>
                <ShareIcon width={12} height={12} className={styles.icon} />
                <span>{t('DiscussionsTeaserCardMini.shareButton')}</span>
              </button>
            </div>
          </div>

          <div className={styles.threadsSection}>
            <button type='button' className={styles.startThreadButton} aria-hidden tabIndex={-1}>
              {t('DiscussionsTeaserCardMini.startThreadButton')}
            </button>

            <div className={styles.threadsList}>
              <div className={styles.thread}>
                <div className={styles.threadHeader}>
                  <div className={styles.avatar} />
                  <div className={styles.threadMeta}>
                    <span className={`${styles.gradientTextLink} ${styles.threadUsername}`}>{threads[0].username}</span>
                    <span> • {threads[0].timeAgo}</span>
                  </div>
                </div>
                <div className={styles.threadBody}>
                  <GhostLines
                    widths={['100%', '90%', '95%']}
                    priorGhostLineCount={4}
                    className={styles.threadGhostStack}
                    lineClassName={styles.threadGhostLine}
                  />
                </div>

                <div className={styles.nestedThreadWrapper}>
                  <div className={`${styles.thread} ${styles.nestedThread}`}>
                    <div className={styles.threadHeader}>
                      <div className={styles.avatarWithCurve}>
                        <svg
                          className={styles.threadlineCurve}
                          width='100%'
                          height='100%'
                          viewBox='5 0 32 24'
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            overflow: 'visible',
                            pointerEvents: 'none',
                          }}
                          aria-hidden>
                          <path d='M -6 12 C -20 12, -35 8, -40 -5' stroke='rgba(255, 255, 255, 0.1)' strokeWidth='1.5' fill='none' />
                        </svg>
                        <div className={`${styles.avatar} ${styles.quant}`} />
                      </div>
                      <div className={styles.threadMeta}>
                        <span className={`${styles.gradientTextLink} ${styles.threadUsername}`}>{threads[1].username}</span>
                        <span> • {threads[1].timeAgo}</span>
                      </div>
                    </div>
                    <div className={styles.threadBody}>
                      <GhostLines
                        widths={['100%', '85%']}
                        priorGhostLineCount={4}
                        className={styles.threadGhostStack}
                        lineClassName={styles.threadGhostLine}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.thread}>
                <div className={styles.threadHeader}>
                  <div className={`${styles.avatar} ${styles.analyst}`} />
                  <div className={styles.threadMeta}>
                    <span className={`${styles.gradientTextLink} ${styles.threadUsername}`}>{threads[2].username}</span>
                    <span> • {threads[2].timeAgo}</span>
                  </div>
                </div>
                <div className={styles.threadBody}>
                  <GhostLines
                    widths={['100%', '85%', '90%']}
                    priorGhostLineCount={4}
                    className={styles.threadGhostStack}
                    lineClassName={styles.threadGhostLine}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </EquivoxShellFlat>
  );
}
