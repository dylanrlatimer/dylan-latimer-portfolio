'use client';

import { dataReveal, useRevealVisible, type UseRevealVisibleOptions } from '@/common/reveal';
import { EQUIVOX_V1_IN_VIEW_MOBILE, EQUIVOX_V1_IN_VIEW_MOBILE_QUERY } from '@/features/equivox/lib/equivoxV1InViewPresets';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import { useMediaQuery } from '@/features/home/hooks/useMediaQuery';
import EquivoxV1CardSpotlight from '@/features/equivox/components/v1/feature-page/EquivoxV1CardSpotlight';
import styles from './Timeline.module.css';

interface TimelineRowProps {
  index: number;
  section: TimelineSection;
  registerRowRef: (index: number, node: HTMLElement | null) => void;
  isUnlocked: boolean;
}

export function TimelineRow({ index, section, registerRowRef, isUnlocked }: TimelineRowProps) {
  const mobileInView = useMediaQuery(EQUIVOX_V1_IN_VIEW_MOBILE_QUERY);
  const revealOpts = (
    mobileInView ? EQUIVOX_V1_IN_VIEW_MOBILE : { threshold: section.triggerThreshold, rootMargin: section.triggerRootMargin }
  ) as UseRevealVisibleOptions<HTMLDivElement>;

  const { ref: cardRef, visible: cardVisible } = useRevealVisible<HTMLDivElement>(revealOpts);
  const { ref: textRef, visible: textVisible } = useRevealVisible<HTMLDivElement>(revealOpts);

  const cardWrap = (
    <div
      ref={cardRef}
      className={`${styles.timelineRow__cardWrap} sr-assemble`}
      data-reveal={dataReveal(cardVisible)}
      data-animate-in={cardVisible ? 'true' : 'false'}
      inert>
      <EquivoxV1CardSpotlight>
        <section.Card animateIn={cardVisible} borderUnlocked={isUnlocked} />
      </EquivoxV1CardSpotlight>
    </div>
  );

  const textBlock = (
    <div
      ref={textRef}
      className={`${styles.timelineRow__text} sr-assemble`}
      data-reveal={dataReveal(textVisible)}
      data-animate-in={textVisible ? 'true' : 'false'}>
      <h2 className={styles.timelineRow__title}>{section.title}</h2>
      {section.content}
    </div>
  );

  return (
    <article
      ref={(node) => registerRowRef(index, node)}
      className={styles.timelineRow}
      data-section-id={section.id}
      data-unlocked={isUnlocked ? 'true' : 'false'}>
      <div
        className={`${styles.timelineRow__column} ${styles.timelineRow__left} ${section.reverse ? styles.timelineRow__cardColumn : styles.timelineRow__textColumn}`}>
        {section.reverse ? cardWrap : textBlock}
      </div>
      <div
        className={`${styles.timelineRow__column} ${styles.timelineRow__right} ${section.reverse ? styles.timelineRow__textColumn : styles.timelineRow__cardColumn}`}>
        {section.reverse ? textBlock : cardWrap}
      </div>
    </article>
  );
}
