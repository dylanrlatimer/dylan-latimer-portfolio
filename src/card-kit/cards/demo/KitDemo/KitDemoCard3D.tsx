'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { DemoShell3D } from '../../../projects/shells';
import { GhostLines } from '../../../primitives/GhostLines';
import { MockAvatar } from '../../../primitives/MockAvatar';
import { MockInput } from '../../../primitives/MockInput';
import { config } from './config';
import styles from './KitDemoCard3D.module.css';

const DEMO_USER_ID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';

export default function KitDemoCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('demo', 'kit-demo');

  return (
    <DemoShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <div className={styles.header}>
          <MockAvatar userId={DEMO_USER_ID} size={44} />
          <div className={styles.meta}>
            <h2 className={styles.title}>{t('KitDemoCard3D.title')}</h2>
            <p className={styles.subtitle}>{t('KitDemoCard3D.subtitle')}</p>
          </div>
          <span className={styles.badge}>{t('KitDemoCard3D.badge')}</span>
        </div>

        <div className={`card-alt ${styles.panel}`}>
          <h3 className={styles.panelTitle}>{t('KitDemoCard3D.panelTitle')}</h3>
          <GhostLines widths={['92%', '78%', '64%']} className={styles.ghostStack} />
          <MockInput label={t('KitDemoCard3D.input.label')} value={t('KitDemoCard3D.input.value')} />
          <div className={styles.actions}>
            <button type='button' className='btn btnGradient btnLarge' aria-hidden>
              <span className='btnGradientInner'>{t('KitDemoCard3D.primaryAction')}</span>
            </button>
            <button type='button' className='btn btnNeutral btnLarge' aria-hidden>
              {t('KitDemoCard3D.secondaryAction')}
            </button>
          </div>
        </div>
      </div>
    </DemoShell3D>
  );
}
