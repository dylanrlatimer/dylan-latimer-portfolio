'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ThreadlineCurve } from '../../../primitives/ThreadlineCurve';
import { ChatIcon, HeartIcon } from '../../../icons/equivox';
import { DISCUSSION_THREADS_GHOST_WIDTHS, type DiscussionThreadNode } from './mockData';
import styles from './DiscussionThreadsCard3D.module.css';

function ReplyComposerMock() {
  const t = useCardKitCard('equivox', 'discussion-threads');

  return (
    <div className={styles.inlineComposer}>
      <div className={styles.editorWrapper}>
        <div className={styles.placeholder}>{t('DiscussionThreadsSections.ReplyComposerMock.placeholder')}</div>
        <div className={styles.editor} aria-hidden />
      </div>

      <div className={styles.inlineActions}>
        <div className={styles.formatControls}>
          <button type='button' className={styles.formatToggle} aria-hidden>
            {t('DiscussionThreadsSections.ReplyComposerMock.formatToggle')}
          </button>
        </div>

        <div className={styles.buttonRow}>
          <button type='button' className={styles.cancelButton} aria-hidden>
            {t('DiscussionThreadsSections.ReplyComposerMock.cancelButton')}
          </button>
          <button type='button' className={styles.submitButton} aria-hidden>
            {t('DiscussionThreadsSections.ReplyComposerMock.submitButton')}
          </button>
        </div>
      </div>
    </div>
  );
}

interface MockThreadNodeProps {
  thread: DiscussionThreadNode;
  depth: number;
  isLast: boolean;
}

export function MockThreadNode({ thread, depth, isLast }: MockThreadNodeProps) {
  const t = useCardKitCard('equivox', 'discussion-threads');

  const containerRef = useRef<HTMLDivElement>(null);
  const [eraserHeight, setEraserHeight] = useState(0);

  const totalReplies = thread.replies?.length ?? 0;
  const hasReplies = totalReplies > 0;
  const threadTone = thread.ghostTone ?? 'Root';
  const collapseLabel = useMemo(
    () => (hasReplies ? t('DiscussionThreadsSections.MockThreadNode.collapseAction') : t('DiscussionThreadsSections.MockThreadNode.replyAction')),
    [hasReplies, t],
  );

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
            <MockAvatar userId={thread.userId} size={24} className='equivoxThreadAvatar' />
          </div>
          <div className='equivoxThreadMeta'>
            <span className='gradientTextLink compact'>{t('DiscussionThreadsSections.MockThreadNode.usernamePrefix')}{thread.username}</span>
            <span> • {thread.timeAgo}</span>
          </div>
        </div>

        <GhostLines
          widths={[...DISCUSSION_THREADS_GHOST_WIDTHS[threadTone]]}
          className={`${styles.ghostBase} ${styles.threadGhost}`}
          lineClassName={styles.ghostLine}
        />

        <div className='equivoxThreadActions'>
          <span className='equivoxThreadActionItem'>
            <HeartIcon width={15} height={15} />
            <span>{thread.likeCount}</span>
          </span>
          <span className='equivoxThreadActionItem'>
            <ChatIcon width={16} height={16} />
            <span>{t('DiscussionThreadsSections.MockThreadNode.replyAction')}</span>
          </span>
          <span className='equivoxThreadActionItem'>{collapseLabel}</span>
        </div>

        {thread.showComposer && <ReplyComposerMock />}
      </div>

      {hasReplies && (
        <div className='equivoxReplyGroup'>
          <div className='equivoxThreadlineInReply' aria-hidden />
          {thread.replies!.map((reply, idx) => (
            <MockThreadNode key={reply.id} thread={reply} depth={depth + 1} isLast={idx === totalReplies - 1} />
          ))}
        </div>
      )}
    </div>
  );
}
