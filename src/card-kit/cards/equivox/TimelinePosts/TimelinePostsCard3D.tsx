'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { NotificationsIcon } from '../../../icons/equivox';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { buildTimelinePostLoop, getTimelineFeedConstants, getTimelineMockPosts, TIMELINE_HEADER_PROFILE_USER_ID } from './mockData';
import { TimelinePostCard } from './PostCard';
import styles from './TimelinePostsCard3D.module.css';

export default function TimelinePostsCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'timeline-posts');
  const feedConstants = getTimelineFeedConstants(t);
  const basePosts = useMemo(() => getTimelineMockPosts(t), [t]);
  const baseLoop = useMemo(() => buildTimelinePostLoop(basePosts, feedConstants.minPostsInLoop), [basePosts, feedConstants.minPostsInLoop]);

  const cycleRef = useRef<HTMLDivElement>(null);

  const [cycleHeight, setCycleHeight] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const node = cycleRef.current;
    if (!node) return;

    const updateCycleHeight = () => {
      setCycleHeight(node.offsetHeight);
    };

    updateCycleHeight();
    const observer = new ResizeObserver(updateCycleHeight);
    observer.observe(node);
    window.addEventListener('resize', updateCycleHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateCycleHeight);
    };
  }, [baseLoop.length]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const canAnimate = cycleHeight > 0 && !prefersReducedMotion;
  const durationSeconds = cycleHeight > 0 ? Math.max(cycleHeight / feedConstants.scrollSpeedPxPerSec, 8) : 0;

  const trackStyle = {
    '--scroll-distance': `${cycleHeight}px`,
    '--scroll-duration': `${durationSeconds.toFixed(2)}s`,
  } as CSSProperties;

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <div className={styles.topTitleRow}>
          <h3 className={styles.cardTitle}>{t('TimelinePostsCard3D.title')}</h3>
          <div className={styles.headerIcons} aria-hidden>
            <div className={styles.notifications} title={t('TimelinePostsCard3D.notificationsTitle')}>
              <NotificationsIcon className={styles.notificationsIcon} />
              <div className={styles.notificationBadge}>{feedConstants.notificationBadgeCount}</div>
            </div>
            <div className={styles.profile}>
              <div className={styles.profileAvatarWrapper}>
                <MockAvatar userId={TIMELINE_HEADER_PROFILE_USER_ID} size={40} className={styles.profileAvatar} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.feedViewport} aria-hidden>
          <div className={styles.feedPadding}>
            <div className={`${styles.feedTrack} ${canAnimate ? styles.feedTrackAnimate : ''}`} style={trackStyle}>
              <div className={styles.feedCycle} ref={cycleRef}>
                {baseLoop.map((post) => (
                  <div key={post.id} className={styles.postWrap}>
                    <TimelinePostCard post={post} />
                  </div>
                ))}
              </div>
              <div className={styles.feedCycle}>
                {baseLoop.map((post) => (
                  <div key={`${post.id}-dup`} className={styles.postWrap}>
                    <TimelinePostCard post={post} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
