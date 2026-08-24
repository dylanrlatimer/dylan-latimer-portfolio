'use client';

import type { CardMiniProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { ArrowIcon, ClipboardIcon, ShareIcon, ThumbsUpIcon } from '../../../icons/equivox';
import { EquivoxShellFlat } from '../../../projects/shells';
import { miniConfig } from './miniConfig';
import styles from './ProposalsTeaserCardMini.module.css';

const BODY_GHOST_FIRST = ['100%', '95%', '100%', '90%', '80%'];
const BODY_GHOST_SECOND = ['100%', '95%', '100%', '90%', '80%'];

export default function ProposalsTeaserCardMini({ animateIn = true }: CardMiniProps) {
  const t = useCardKitCard('equivox', 'proposals-teaser');
  const phases = t.raw('ProposalsTeaserCardMini.phases') as string[];

  return (
    <EquivoxShellFlat {...miniConfig} animateIn={animateIn}>
      <div className={styles.container}>
        <div className={`${styles.cardWrapper} ${styles.animatedWrapper}`}>
          <div className={`${styles.wrapper} ${styles.animatedComponent}`}>
            <button type='button' className={`${styles.arrowButton} ${styles.rightArrow}`} disabled aria-hidden tabIndex={-1}>
              <ArrowIcon width={16} height={9} className={styles.progressArrow} />
            </button>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} />
              {phases.map((label, i) => (
                <div key={label} className={`${styles.phaseLabel} ${i === 0 ? styles.active : ''}`}>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <button type='button' className={styles.arrowButton} disabled={false} aria-hidden tabIndex={-1}>
              <ArrowIcon width={16} height={9} className={styles.progressArrow} />
            </button>
          </div>

          <section className={`${styles.card} ${styles.animatedComponent}`}>
            <header className={styles.header}>
              <div className={styles.headerLeft}>
                <h1 className={styles.title}>{t('ProposalsTeaserCardMini.title')}</h1>
                <div className={styles.usernameRow}>
                  <span className={`${styles.gradientTextLink} ${styles.username}`}>{t('ProposalsTeaserCardMini.username')}</span>
                  <span className={styles.dotSeparator}>•</span>
                  <span className={styles.timestamp}>{t('ProposalsTeaserCardMini.timestamp')}</span>
                </div>
              </div>

              <div className={styles.headerRight}>
                <div className={styles.supportInline}>
                  <span className={`${styles.gradientTextLink} ${styles.ticker}`}>{t('ProposalsTeaserCardMini.ticker')}</span>
                  <span className={styles.inlineDivider}>/</span>
                  <div className={styles.inlineSupportGroup}>
                    <span className={styles.inlineCount}>
                      <span className={styles.num}>12</span>
                      <span className={styles.slash}> / </span>
                      <span className={styles.num}>50</span>
                    </span>
                  </div>
                </div>
              </div>
            </header>

            <div className={styles.grid}>
              <article className={styles.contentPanel}>
                <div className={styles.bodyText}>
                  <GhostLines
                    widths={BODY_GHOST_FIRST}
                    priorGhostLineCount={0}
                    className={styles.homeProposalGhostStack}
                    lineClassName={styles.homeProposalGhostLine}
                  />
                  <GhostLines
                    widths={BODY_GHOST_SECOND}
                    priorGhostLineCount={5}
                    className={`${styles.homeProposalGhostStack} ${styles.homeProposalGhostSecond}`}
                    lineClassName={styles.homeProposalGhostLine}
                  />
                </div>
              </article>

              <aside className={styles.aside}>
                <div className={styles.asideCard}>
                  <div className={styles.asideHeader}>
                    <h3 className={styles.asideTitle}>{t('ProposalsTeaserCardMini.supportTitle')}</h3>
                    <div className={styles.asideCount}>{t('ProposalsTeaserCardMini.supportCount')}</div>
                  </div>

                  <div className={styles.progressWrap}>
                    <div className={styles.progressTrack}>
                      <div className={styles.progressBarInner} />
                    </div>
                    <span className={styles.progressPct}>{t('ProposalsTeaserCardMini.progressPercent')}</span>
                  </div>

                  <div className={styles.buttonStack}>
                    <button type='button' className={`${styles.btnGradient} ${styles.btnFullWidth}`} aria-hidden tabIndex={-1}>
                      <span className={`${styles.btnGradientInner} ${styles.btnFullWidth}`}>
                        <ThumbsUpIcon width={12} height={12} className={styles.thumbsUpIcon} />
                        <span className={styles.buttonText}>{t('ProposalsTeaserCardMini.supportButton')}</span>
                      </span>
                    </button>

                    <button type='button' className={`${styles.btn} ${styles.btnNeutral} ${styles.btnFullWidth}`} aria-hidden tabIndex={-1}>
                      <ClipboardIcon width={12} height={12} className={styles.buttonIcon} />
                      {t('ProposalsTeaserCardMini.verifyHoldingsButton')}
                    </button>

                    <button type='button' className={`${styles.btn} ${styles.btnNeutral} ${styles.btnFullWidth}`} aria-hidden tabIndex={-1}>
                      <ShareIcon width={12} height={12} className={styles.buttonIcon} />
                      {t('ProposalsTeaserCardMini.shareButton')}
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </EquivoxShellFlat>
  );
}
