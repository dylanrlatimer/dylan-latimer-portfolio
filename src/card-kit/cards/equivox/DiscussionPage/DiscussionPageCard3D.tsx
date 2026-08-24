'use client';

import type { Card3DProps } from '../../../core/contract';
import { cardKitRawScalar, useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ChatIcon, HeartIcon, ShareIcon } from '../../../icons/equivox';
import { EquivoxShell3D } from '../../../projects/shells';
import { MockThreadNode } from './DiscussionPageSections';
import { config } from './config';
import { DISCUSSION_PAGE_POST_GHOST_WIDTHS, DISCUSSION_PAGE_POST_USER_ID, getDiscussionPageThreads } from './mockData';
import styles from './DiscussionPageCard3D.module.css';

export default function DiscussionPageCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'discussion-page');
  const threads = getDiscussionPageThreads(t);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.body}>
        <div className={styles.content}>
          <div className='mockPostHeader'>
            <div className='mockPostCard card'>
              <div className='mockHeaderRow'>
                <div className='mockAvatarWrapper'>
                  <MockAvatar userId={DISCUSSION_PAGE_POST_USER_ID} size={40} className='mockAvatar' />
                </div>
                <div className='mockUserInfo'>
                  <div className='mockUsernameRow'>
                    <span className='gradientTextLink compact'>{t('DiscussionPageCard3D.postUsername')}</span>
                  </div>
                  <div className='mockTimestampRow'>
                    <span className='mockTimestamp'>{t('DiscussionPageCard3D.postTimeAgo')}</span>
                  </div>
                </div>
              </div>
              <div className={styles.postBody}>
                <GhostLines widths={[...DISCUSSION_PAGE_POST_GHOST_WIDTHS]} className={styles.ghostPost} lineClassName={styles.ghostLine} />
              </div>
              <div className='mockPostActions'>
                <div className='btn btnStandardIcon mockIconButton'>
                  <HeartIcon width={17} height={17} />
                  <span>{cardKitRawScalar(t, 'DiscussionPageCard3D.likeCount')}</span>
                </div>
                <div className='btn btnStandardIcon mockThreadButton'>
                  <ChatIcon width={16} height={16} />
                  <span>{cardKitRawScalar(t, 'DiscussionPageCard3D.replyCount')}</span>
                </div>
                <div className='btn btnStandardIcon mockIconButton'>
                  <ShareIcon width={17} height={17} className='mockButtonIcon' />
                  <span>{t('DiscussionPageCard3D.shareButton')}</span>
                </div>
              </div>
            </div>
          </div>

          <button type='button' className={`${styles.startThreadButton} kit-start-thread-pill`} aria-hidden>
            {t('DiscussionPageCard3D.startThreadButton')}
          </button>

          <div className='equivoxThreadList'>
            {threads.map((thread, idx) => (
              <MockThreadNode
                key={thread.userId}
                userId={thread.userId}
                username={thread.username}
                timeAgo={thread.timeAgo}
                likeCount={thread.likeCount}
                depth={0}
                isLast={idx === threads.length - 1}
                hasReplies={thread.hasReplies}
                ghostVariant={thread.ghostVariant}
              />
            ))}
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
