'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShell3D } from '../../../projects/shells';
import { MockThreadNode } from './DiscussionThreadsSections';
import { config } from './config';
import { getDiscussionThreadsTree } from './mockData';
import styles from './DiscussionThreadsCard3D.module.css';

export default function DiscussionThreadsCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'discussion-threads');
  const threadsTree = getDiscussionThreadsTree(t);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.body}>
        <div className={styles.content}>
          <div className={`equivoxThreadList ${styles.threadListWideLines}`}>
            {threadsTree.map((thread, idx) => (
              <MockThreadNode key={thread.id} thread={thread} depth={0} isLast={idx === threadsTree.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
