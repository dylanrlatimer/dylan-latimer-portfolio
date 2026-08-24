'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ClipboardIcon, MsftLogoIcon, ShareIcon, ThumbsUpIcon } from '../../../icons/equivox';
import {
  getProposalSupportCompany,
  getProposalSupportStats,
  PROPOSAL_SUPPORT_COMPANY_GHOST_WIDTHS,
  PROPOSAL_SUPPORT_CREATOR_ID,
  PROPOSAL_SUPPORT_IDEA_GHOST_WIDTHS,
} from './mockData';
import styles from './ProposalSupportCard3D.module.css';

export function PhaseBarMock() {
  const t = useCardKitCard('equivox', 'proposal-support');
  const phases = t.raw('ProposalSupportSections.PhaseBarMock.phases') as string[];

  return (
    <div className={styles.progressBar} aria-hidden>
      <div className={styles.progressFill} style={{ width: 'calc(25% + 7px)' }} />
      {phases.map((phase, index) => (
        <div
          key={phase}
          className={`${styles.phaseLabel} ${index === 0 ? styles.active : ''} ${index < phases.length - 1 ? styles.hasSeparator : ''}`}>
          <span>{phase}</span>
        </div>
      ))}
    </div>
  );
}

export function GeneralIdeaCardMock() {
  const t = useCardKitCard('equivox', 'proposal-support');

  return (
    <div className={`card-alt ${styles.generalIdeaCard}`} aria-hidden>
      <div className={styles.creatorRow}>
        <MockAvatar userId={PROPOSAL_SUPPORT_CREATOR_ID} size={48} className={styles.creatorAvatar} />
        <div className={styles.creatorInfo}>
          <div className={styles.creatorLabel}>{t('ProposalSupportSections.GeneralIdeaCardMock.createdByLabel')}</div>
          <span className={`gradientTextLink ${styles.creatorName}`}>{t('ProposalSupportSections.GeneralIdeaCardMock.creatorUsername')}</span>
        </div>
        <div className={styles.metaInfo}>
          <div className={styles.metaLabel}>{t('ProposalSupportSections.GeneralIdeaCardMock.companyLabel')}</div>
          <span className={`gradientTextLink ticker ${styles.tickerLink}`}>{t('ProposalSupportSections.GeneralIdeaCardMock.ticker')}</span>
        </div>
        <div className={styles.metaDivider} />
        <div className={styles.metaInfo}>
          <div className={styles.metaLabel}>{t('ProposalSupportSections.GeneralIdeaCardMock.createdLabel')}</div>
          <div className={styles.metaValue}>{t('ProposalSupportSections.GeneralIdeaCardMock.createdValue')}</div>
        </div>
      </div>

      <div className={styles.ideaSection}>
        <h2 className={styles.sectionTitle}>{t('ProposalSupportSections.GeneralIdeaCardMock.sectionTitle')}</h2>
        <GhostLines widths={[...PROPOSAL_SUPPORT_IDEA_GHOST_WIDTHS]} className={styles.ghostStack} lineClassName={styles.ghostLine} />
        <button type='button' className={styles.readMore} aria-hidden>
          {t('ProposalSupportSections.GeneralIdeaCardMock.readMore')}
        </button>
      </div>
    </div>
  );
}

export function SupportCardMock() {
  const t = useCardKitCard('equivox', 'proposal-support');
  const stats = getProposalSupportStats(t);

  return (
    <div className={`card-alt ${styles.supportCard}`} aria-hidden>
      <div className={styles.supportHeader}>
        <h3 className={styles.supportTitle}>{t('ProposalSupportSections.SupportCardMock.title')}</h3>
        <div className={styles.supportCount}>
          {stats.current.toLocaleString()} / {stats.goal.toLocaleString()} {t('ProposalSupportSections.SupportCardMock.supportersLabel')}
        </div>
      </div>

      <div className={styles.progressWrap}>
        <div className={styles.progressTrack}>
          <div className={styles.progressBarInner} style={{ width: `${stats.percent}%` }} />
        </div>
        <span className={styles.progressPct}>{stats.percent}%</span>
      </div>

      <div className={styles.buttonStack}>
        <button type='button' className='btnGradient btnFullWidth' aria-hidden>
          <span className='btnGradientInner'>
            <ThumbsUpIcon width={16} height={16} className={styles.buttonIconSupport} />
            <span className={styles.buttonText}>{t('ProposalSupportSections.SupportCardMock.supportButton')}</span>
          </span>
        </button>

        <button type='button' className={`btn btnNeutral btnLarge btnFullWidth ${styles.mockButton}`} aria-hidden>
          <ClipboardIcon width={16} height={16} className={styles.buttonIcon} />
          {t('ProposalSupportSections.SupportCardMock.verifyHoldingsButton')}
        </button>

        <button type='button' className={`btn btnNeutral btnLarge btnFullWidth ${styles.mockButton}`} aria-hidden>
          <ShareIcon width={16} height={16} className={styles.buttonIcon} />
          {t('ProposalSupportSections.SupportCardMock.shareButton')}
        </button>
      </div>

      <button type='button' className={styles.inlineLink} aria-hidden>
        {t('ProposalSupportSections.SupportCardMock.viewAllSupporters')}
      </button>
    </div>
  );
}

export function CompanyCardMock() {
  const t = useCardKitCard('equivox', 'proposal-support');
  const company = getProposalSupportCompany(t);

  return (
    <div className={`card-alt ${styles.companyCard}`} aria-hidden>
      <div className={styles.companyHeader}>
        <MsftLogoIcon width={34} height={34} className={styles.companyLogo} />
        <div className={styles.companyInfo}>
          <span className={`gradientTextLink ticker ${styles.companyTicker}`}>
            {t('ProposalSupportSections.CompanyCardMock.tickerPrefix')}{company.ticker}
          </span>
          <h3 className={styles.companyName}>{company.name}</h3>
        </div>
      </div>

      <GhostLines
        widths={[...PROPOSAL_SUPPORT_COMPANY_GHOST_WIDTHS]}
        priorGhostLineCount={PROPOSAL_SUPPORT_IDEA_GHOST_WIDTHS.length}
        className={styles.ghostStack}
        lineClassName={styles.ghostLine}
      />

      <button type='button' className={styles.readMore} aria-hidden>
        {t('ProposalSupportSections.CompanyCardMock.seeMore')}
      </button>

      <div className={styles.companyMeta}>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>{t('ProposalSupportSections.CompanyCardMock.sectorLabel')}</span>
          <span className={styles.metaValue}>{company.sector}</span>
        </div>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>{t('ProposalSupportSections.CompanyCardMock.industryLabel')}</span>
          <span className={styles.metaValue}>{company.industry}</span>
        </div>
      </div>
    </div>
  );
}
