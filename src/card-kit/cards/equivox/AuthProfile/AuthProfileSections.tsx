'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { ChatIcon, HeartIcon, ShareIcon } from '../../../icons/equivox';
import type { AuthProfilePost } from './mockData';
import styles from './AuthProfileCard3D.module.css';

export function ProfilePostCard({ post }: { post: AuthProfilePost }) {
  const t = useCardKitCard('equivox', 'auth-profile');

  return (
    <article className={`${styles.postCard} card`} aria-hidden>
      <div className={styles.postHeader}>
        <MockAvatar userId={post.userId} size={30} className={styles.postAvatar} />
        <div className={styles.postMeta}>
          <span className='gradientTextLink compact'>{t('AuthProfileSections.ProfilePostCard.usernamePrefix')}{post.username}</span>
          <span className={styles.postTime}>• {post.timeAgo}</span>
        </div>
      </div>

      <GhostLines widths={post.lines.map((w) => `${w}%`)} className={styles.ghostPost} lineClassName={styles.ghostLine} />

      <div className={styles.postActions}>
        <span className={styles.postAction}>
          <HeartIcon width={14} height={14} />
          <span>{post.likes}</span>
        </span>
        <span className={styles.postAction}>
          <ChatIcon width={16} height={16} />
          <span>{post.replies}</span>
        </span>
        <span className={styles.postAction}>
          <ShareIcon width={14} height={14} className={styles.shareIcon} />
          <span>{t('AuthProfileSections.ProfilePostCard.shareButton')}</span>
        </span>
      </div>
    </article>
  );
}
