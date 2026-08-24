'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import styles from './TimelineComposerCard3D.module.css';
import { getTimelineComposerPollOptions } from './mockData';

export function DraftTextMock() {
  const t = useCardKitCard('equivox', 'timeline-composer');
  const lines = t.raw('TimelineComposerSections.DraftTextMock.lines') as string[];

  return (
    <div className={styles.textDraft} aria-hidden>
      <p className={styles.linePrimary}>{lines[0]}</p>
      <p className={styles.lineSecondary}>{lines[1]}</p>
    </div>
  );
}

export function PollComposerMock() {
  const t = useCardKitCard('equivox', 'timeline-composer');
  const options = getTimelineComposerPollOptions(t);

  return (
    <div className={styles.pollContainer} aria-hidden>
      <div className={styles.pollHeader}>
        <span className={styles.pollTitle}>{t('TimelineComposerSections.PollComposerMock.title')}</span>
      </div>
      <div className={styles.pollOptionList}>
        {options.map((option, index) => (
          <div key={option} className={styles.pollOptionRow}>
            <span className={styles.pollOptionIndex}>{index + 1}</span>
            <div className={styles.pollOptionInput}>{option}</div>
            <span className={styles.pollOptionRemove}>{t('TimelineComposerSections.PollComposerMock.removeOption')}</span>
          </div>
        ))}
      </div>
      <div className={styles.pollFooter}>
        <span className={styles.addOption}>{t('TimelineComposerSections.PollComposerMock.addOption')}</span>
        <span className={styles.pollMeta}>{t('TimelineComposerSections.PollComposerMock.optionsMeta')}</span>
      </div>
    </div>
  );
}
