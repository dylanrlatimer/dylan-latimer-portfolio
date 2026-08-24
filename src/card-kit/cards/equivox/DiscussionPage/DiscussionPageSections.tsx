'use client';

import { useEffect, useRef, useState } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ThreadlineCurve } from '../../../primitives/ThreadlineCurve';
import { ChatIcon, HeartIcon } from '../../../icons/equivox';
import {
  DISCUSSION_PAGE_POST_GHOST_WIDTHS,
  DISCUSSION_PAGE_REPLY_USER_ID,
  DISCUSSION_PAGE_THREAD_GHOST_WIDTHS,
  type DiscussionGhostVariant,
} from './mockData';
import styles from './DiscussionPageCard3D.module.css';

interface MockThreadNodeProps {
  userId: string;
  username: string;
  timeAgo: string;
  likeCount: number;
  depth: number;
  isLast: boolean;
  hasReplies?: boolean;
  ghostVariant?: DiscussionGhostVariant;
}

export function MockThreadNode({ userId, username, timeAgo, likeCount, depth, isLast, hasReplies, ghostVariant = 'First' }: MockThreadNodeProps) {
  const t = useCardKitCard('equivox', 'discussion-page');
  const nestedReply = t.raw('DiscussionPageSections.MockThreadNode.nestedReply') as { username: string; timeAgo: string };

  const containerRef = useRef<HTMLDivElement>(null);
  const [eraserHeight, setEraserHeight] = useState(0);

  useEffect(() => {
    if (!isLast || !containerRef.current) return;
    const node = containerRef.current;
    const observer = new ResizeObserver(([entry]) => {
      setEraserHeight(entry.contentRect.height * 0.995);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [isLast]);

  return (
    <div className='equivoxThreadWrapper' style={{ paddingLeft: '2.25rem' }} ref={containerRef}>
      {depth > 0 && <div className='equivoxThreadlineVertical' style={{ bottom: isLast ? `${eraserHeight}px` : '0%' }} aria-hidden />}
      {isLast && <div className='equivoxThreadlineEraser' style={{ height: `${eraserHeight}px` }} aria-hidden />}
      <div className='equivoxThreadContent'>
        <div className='equivoxThreadHeader'>
          <div className='equivoxAvatarWithCurve'>
            {depth > 0 && <ThreadlineCurve />}
            <MockAvatar userId={userId} size={24} className='equivoxThreadAvatar' />
          </div>
          <div className='equivoxThreadMeta'>
            <span className='gradientTextLink compact'>{t('DiscussionPageSections.MockThreadNode.usernamePrefix')}{username}</span>
            <span> • {timeAgo}</span>
          </div>
        </div>
        <GhostLines widths={[...DISCUSSION_PAGE_THREAD_GHOST_WIDTHS[ghostVariant]]} className={styles.ghostThread} lineClassName={styles.ghostLine} />
        <div className='equivoxThreadActions'>
          <span className='equivoxThreadActionItem'>
            <HeartIcon width={16} height={16} />
            <span>{likeCount}</span>
          </span>
          <span className='equivoxThreadActionItem'>
            <ChatIcon width={16} height={16} />
            <span>{t('DiscussionPageSections.MockThreadNode.replyAction')}</span>
          </span>
          <span className='equivoxThreadActionItem'>{t('DiscussionPageSections.MockThreadNode.collapseAction')}</span>
        </div>
      </div>
      {hasReplies && (
        <div className='equivoxReplyGroup'>
          <div className='equivoxThreadlineInReply' aria-hidden />
          <MockThreadNode
            userId={DISCUSSION_PAGE_REPLY_USER_ID}
            username={nestedReply.username.replace('@', '')}
            timeAgo={nestedReply.timeAgo}
            likeCount={1}
            depth={1}
            isLast
            ghostVariant='Reply'
          />
        </div>
      )}
    </div>
  );
}
