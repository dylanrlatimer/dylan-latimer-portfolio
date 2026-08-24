'use client';

import type { Card3DProps } from '../../../core/contract';
import { cardKitRawScalar, useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ChatIcon, HeartIcon, ShareIcon } from '../../../icons/equivox';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { DISCUSSION_MEDIA_ITEMS, DISCUSSION_MEDIA_POST_GHOST_WIDTHS, DISCUSSION_MEDIA_USER_ID } from './mockData';
import styles from './DiscussionMediaCard3D.module.css';

export default function DiscussionMediaCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'discussion-media');
  const displayCount = Math.min(DISCUSSION_MEDIA_ITEMS.length, 4);
  const remainingCount = DISCUSSION_MEDIA_ITEMS.length > 4 ? DISCUSSION_MEDIA_ITEMS.length - 4 : 0;

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className='mockPostCard card'>
        <div className='mockHeaderRow'>
          <div className='mockAvatarWrapper'>
            <MockAvatar userId={DISCUSSION_MEDIA_USER_ID} size={40} className='mockAvatar' />
          </div>
          <div className='mockUserInfo'>
            <div className='mockUsernameRow'>
              <span className='gradientTextLink compact'>{t('DiscussionMediaCard3D.username')}</span>
            </div>
            <div className='mockTimestampRow'>
              <span className='mockTimestamp'>{t('DiscussionMediaCard3D.timeAgo')}</span>
            </div>
          </div>
        </div>

        <GhostLines widths={[...DISCUSSION_MEDIA_POST_GHOST_WIDTHS]} className={styles.ghostPost} lineClassName={styles.ghostLine} />

        <div className={styles.mediaContainer}>
          <div className={styles.mediaGrid} data-count={DISCUSSION_MEDIA_ITEMS.length}>
            {DISCUSSION_MEDIA_ITEMS.slice(0, displayCount).map((item, index) => (
              <div key={item.id} className={styles.mediaItem}>
                <div className={styles.mediaPlaceholder} style={{ background: item.gradient }} aria-hidden />
                {index === 3 && remainingCount > 0 && (
                  <div className={styles.overlay} aria-hidden>
                    <div className={styles.overlayContent}>
                      <span className={styles.overlayText}>
                        {t('DiscussionMediaCard3D.mediaOverlayPrefix')}{remainingCount}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className='mockPostActions'>
          <div className='btn btnStandardIcon mockIconButton'>
            <HeartIcon width={17} height={17} />
            <span>{cardKitRawScalar(t, 'DiscussionMediaCard3D.likeCount')}</span>
          </div>
          <div className='btn btnStandardIcon mockThreadButton'>
            <ChatIcon width={16} height={16} />
            <span>{cardKitRawScalar(t, 'DiscussionMediaCard3D.replyCount')}</span>
          </div>
          <div className='btn btnStandardIcon mockIconButton'>
            <ShareIcon width={17} height={17} className='mockButtonIcon' />
            <span>{t('DiscussionMediaCard3D.shareButton')}</span>
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
