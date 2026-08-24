'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { EquivoxShell3D } from '../../../projects/shells';
import { ProfilePostCard } from './AuthProfileSections';
import { config } from './config';
import { getAuthProfilePosts, getAuthProfileUser } from './mockData';
import styles from './AuthProfileCard3D.module.css';

export default function AuthProfileCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'auth-profile');
  const user = getAuthProfileUser(t);
  const posts = getAuthProfilePosts(t);
  const stats = t.raw('AuthProfileCard3D.stats') as Array<{ count: string; label: string }>;
  const tabs = t.raw('AuthProfileCard3D.tabs') as string[];

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <section className={`${styles.profileHeaderCard} card`} aria-hidden>
          <div className={styles.identityRow}>
            <MockAvatar userId={user.userId} size={72} className={styles.profileAvatar} />
            <div className={styles.identityText}>
              <h3 className={`gradientTextLink ${styles.username}`}>{t('AuthProfileCard3D.usernamePrefix')}{user.username}</h3>
              <p className={styles.displayName}>{user.displayName}</p>
            </div>
          </div>

          <p className={styles.bio}>{user.bio}</p>

          <div className={styles.statsRow}>
            {stats.map((stat) => (
              <span key={stat.label} className={styles.statPill}>
                <strong>{stat.count}</strong> {stat.label}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.tabAndPosts} aria-hidden>
          <div className={styles.tabRow}>
            {tabs.map((tab, index) => (
              <button key={tab} type='button' className={`${styles.tabButton} ${index === 0 ? styles.tabActive : ''}`}>
                {tab}
              </button>
            ))}
          </div>

          <div className={styles.postsList}>
            {posts.map((post) => (
              <ProfilePostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>
    </EquivoxShell3D>
  );
}
