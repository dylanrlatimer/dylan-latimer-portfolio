'use client';

import type { Card3DProps } from '../../../core/contract';
import { cardKitRawScalar, useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ChatIcon, HeartIcon, ShareIcon } from '../../../icons/equivox';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { DISCUSSION_POLLING_POST_GHOST_WIDTHS, DISCUSSION_POLLING_USER_ID, getDiscussionPollingOptions } from './mockData';
import styles from './DiscussionPollingCard3D.module.css';

export default function DiscussionPollingCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'discussion-polling');
  const options = getDiscussionPollingOptions(t);
  const totalVotes = options.reduce((sum, option) => sum + option.votes, 0);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className='mockPostCard card'>
        <div className='mockHeaderRow'>
          <div className='mockAvatarWrapper'>
            <MockAvatar userId={DISCUSSION_POLLING_USER_ID} size={40} className='mockAvatar' />
          </div>
          <div className='mockUserInfo'>
            <div className='mockUsernameRow'>
              <span className='gradientTextLink compact'>{t('DiscussionPollingCard3D.username')}</span>
            </div>
            <div className='mockTimestampRow'>
              <span className='mockTimestamp'>{t('DiscussionPollingCard3D.timeAgo')}</span>
            </div>
          </div>
        </div>

        <GhostLines widths={[...DISCUSSION_POLLING_POST_GHOST_WIDTHS]} className={styles.ghostPost} lineClassName={styles.ghostLine} />

        <div className={styles.pollWrapper}>
          <div className={styles.optionsList}>
            {options.map((option) => {
              const percentage = totalVotes === 0 ? 0 : Math.round((option.votes / totalVotes) * 100);

              return (
                <button
                  key={option.id}
                  type='button'
                  className={`${styles.option} ${option.selected ? styles.selected : ''} ${styles.showResults}`}
                  aria-hidden>
                  <div className={styles.optionContent}>
                    <span className={styles.optionText}>{option.label}</span>
                    <span className={styles.percentage}>{percentage}%</span>
                  </div>
                  <div className={styles.fillBar}>
                    <div className={styles.fillProgress} style={{ width: `${percentage}%` }} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className={styles.voteCount}>
            {totalVotes} {t('DiscussionPollingCard3D.voteCountLabel')}
          </div>
        </div>

        <div className='mockPostActions'>
          <div className='btn btnStandardIcon mockIconButton'>
            <HeartIcon width={17} height={17} />
            <span>{cardKitRawScalar(t, 'DiscussionPollingCard3D.likeCount')}</span>
          </div>
          <div className='btn btnStandardIcon mockThreadButton'>
            <ChatIcon width={16} height={16} />
            <span>{cardKitRawScalar(t, 'DiscussionPollingCard3D.replyCount')}</span>
          </div>
          <div className='btn btnStandardIcon mockIconButton'>
            <ShareIcon width={17} height={17} className='mockButtonIcon' />
            <span>{t('DiscussionPollingCard3D.shareButton')}</span>
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
