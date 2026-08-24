'use client';

import { useMemo } from 'react';
import { MainColumn } from '@/common/ui/MainColumn';
import type { TimelineSection } from '@/features/equivox/types/timeline';
import { useTimelineProgress } from '@/features/equivox/hooks/useTimelineProgress';
import ProgressLine from './ProgressLine';
import { TimelineRow } from './TimelineRow';
import styles from './Timeline.module.css';

export interface TimelineProps {
  sections: TimelineSection[];
}

export default function Timeline({ sections }: TimelineProps) {
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const { timelineRef, registerRowRef, timelineProgressTarget, dotOffsets, unlockedSectionIds, handleDotUnlock, timelineRailEnabled } =
    useTimelineProgress(sectionIds);

  return (
    <section className={styles.timelineSection}>
      <MainColumn>
        <p className={styles.timelineSection__srOnly}>
          Each step pairs a heading and description with a decorative 3D preview of the Equivox UI. Those previews are skipped in screen reader navigation and
          are not interactive for assistive technology—the text beside each preview is authoritative.
        </p>
        <div ref={timelineRef} className={styles.timelineSection__layout}>
          {timelineRailEnabled ? (
            <div className={styles.timelineSection__progressRail}>
              <ProgressLine
                targetProgress={timelineProgressTarget}
                dots={dotOffsets}
                onDotUnlock={handleDotUnlock}
                stiffness={0.13}
                damping={0.73}
                dotUnlockWindow={0.09}
              />
            </div>
          ) : null}

          {sections.map((section, index) => (
            <TimelineRow
              key={section.id}
              index={index}
              section={section}
              registerRowRef={registerRowRef}
              isUnlocked={Boolean(unlockedSectionIds[section.id])}
            />
          ))}
        </div>
      </MainColumn>
    </section>
  );
}
