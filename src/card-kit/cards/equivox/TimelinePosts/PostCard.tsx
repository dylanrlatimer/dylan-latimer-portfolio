'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ChatIcon, HeartIcon, ShareIcon } from '../../../icons/equivox';
import type { DiscussionPollOptionMock, TimelinePostMock } from './mockData';
import { TIMELINE_MEDIA_GRADIENTS } from './mockData';
import styles from './TimelinePostsCard3D.module.css';

function PostGhostLines({ widths }: { widths: number[] }) {
  return (
    <div className={styles.ghostPost} aria-hidden>
      {widths.map((width, index) => (
        <div key={index} className={styles.ghostLine} style={{ maxWidth: `${width}%` }} />
      ))}
    </div>
  );
}

function MediaGridMock({ count, overlayPrefix }: { count: number; overlayPrefix: string }) {
  const displayCount = Math.min(count, 4);
  const remainingCount = count > 4 ? count - 4 : 0;
  const gridCount = Math.min(count, 4);

  return (
    <div className={styles.mediaContainer} aria-hidden>
      <div className={styles.mediaGrid} data-count={gridCount}>
        {Array.from({ length: displayCount }).map((_, index) => {
          const showOverlay = index === 3 && remainingCount > 0;
          return (
            <div key={index} className={styles.mediaItem}>
              <div className={styles.mediaPlaceholder} style={{ background: TIMELINE_MEDIA_GRADIENTS[index % TIMELINE_MEDIA_GRADIENTS.length] }} />
              {showOverlay && (
                <div className={styles.mediaOverlay}>
                  <div className={styles.mediaOverlayContent}>
                    <span className={styles.mediaOverlayText}>{overlayPrefix}{remainingCount}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PollMock({ options }: { options: DiscussionPollOptionMock[] }) {
  const t = useCardKitCard('equivox', 'timeline-posts');
  const totalVotes = options.reduce((sum, option) => sum + option.votes, 0);
  const voteLabel = totalVotes === 1 ? t('PostCard.pollVoteCount.singular') : t('PostCard.pollVoteCount.plural');

  return (
    <div className={styles.pollWrapper} aria-hidden>
      <div className={styles.pollOptionsList}>
        {options.map((option) => {
          const percentage = totalVotes === 0 ? 0 : Math.round((option.votes / totalVotes) * 100);
          return (
            <button
              key={option.id}
              type='button'
              className={`${styles.pollOption} ${option.selected ? styles.pollOptionSelected : ''} ${styles.pollOptionShowResults}`}
              aria-hidden>
              <div className={styles.pollOptionContent}>
                <span className={styles.pollOptionText}>{option.label}</span>
                <span className={styles.pollPercentage}>{percentage}%</span>
              </div>
              <div className={styles.fillBar}>
                <div className={styles.fillProgress} style={{ width: `${percentage}%` }} />
              </div>
            </button>
          );
        })}
      </div>
      <div className={styles.pollVoteCount}>
        {totalVotes} {voteLabel}
      </div>
    </div>
  );
}

export function TimelinePostCard({ post }: { post: TimelinePostMock }) {
  const t = useCardKitCard('equivox', 'timeline-posts');
  const showMedia = post.type === 'discussion' && (post.mediaCount ?? 0) > 0;
  const showPoll = post.type === 'discussion' && (post.pollOptions?.length ?? 0) > 0;

  return (
    <article className={`${styles.postCard} card`} aria-hidden>
      <div className={styles.headerRow}>
        <div className={styles.avatarWrapper}>
          <MockAvatar userId={post.userId} size={34} className={styles.avatar} />
        </div>
        <div className={styles.userInfo}>
          <div className={styles.usernameRow}>
            <span className='gradientTextLink compact'>{t('PostCard.usernamePrefix')}{post.username}</span>
          </div>
          <div className={styles.timestampRow}>
            <span className={styles.timestamp}>{post.timeAgo}</span>
          </div>
        </div>
      </div>

      {post.type === 'proposal' && (
        <div className={styles.proposalTitleRow}>
          <h3 className={styles.proposalTitle}>{post.title}</h3>
        </div>
      )}

      <PostGhostLines widths={post.bodyWidths} />

      {showMedia && post.mediaCount && (
        <MediaGridMock count={post.mediaCount} overlayPrefix={t('PostCard.mediaOverlayPrefix')} />
      )}
      {showPoll && post.pollOptions && <PollMock options={post.pollOptions} />}

      <div className={styles.actions}>
        <div className={`btn btnStandardIcon ${styles.iconButton}`}>
          <HeartIcon width={15} height={15} />
          <span>{post.likeCount}</span>
        </div>
        <div className={`btn btnStandardIcon ${styles.iconButton}`}>
          <ChatIcon width={16} height={16} />
          <span>{post.replyCount}</span>
        </div>
        <div className={`btn btnStandardIcon ${styles.iconButton}`}>
          <ShareIcon width={16} height={16} className={styles.buttonIcon} />
          <span>{t('PostCard.shareButton')}</span>
        </div>
      </div>
    </article>
  );
}
