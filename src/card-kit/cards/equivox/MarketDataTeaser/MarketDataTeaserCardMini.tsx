'use client';

import type { CardMiniProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShellFlat } from '../../../projects/shells';
import { miniConfig } from './miniConfig';
import styles from './MarketDataTeaserCardMini.module.css';

const CHART_DATA = [
  { x: 0, y: 20 },
  { x: 15, y: 45 },
  { x: 22, y: 32 },
  { x: 30, y: 50 },
  { x: 38, y: 40 },
  { x: 45, y: 65 },
  { x: 52, y: 55 },
  { x: 60, y: 75 },
  { x: 68, y: 30 },
  { x: 85, y: 85 },
  { x: 100, y: 95 },
];

export default function MarketDataTeaserCardMini({ animateIn = true }: CardMiniProps) {
  const t = useCardKitCard('equivox', 'market-data-teaser');
  const timeframes = t.raw('MarketDataTeaserCardMini.timeframes') as string[];
  const activeTimeframe = t('MarketDataTeaserCardMini.activeTimeframe');

  const pathData = CHART_DATA.map((point, i) => `${i === 0 ? 'M' : 'L'} ${point.x} ${100 - point.y}`).join(' ');
  const areaPath = `${pathData} L 100 100 L 0 100 Z`;

  return (
    <EquivoxShellFlat {...miniConfig} animateIn={animateIn}>
      <div className={styles.container}>
        <div className={`${styles.cardWrapper} ${styles.animatedWrapper}`}>
          <section className={`${styles.card} ${styles.animatedComponent}`}>
            <div className={styles.chartSection}>
              <div className={styles.chartHeader}>
                <h3 className={styles.chartTitle}>{t('MarketDataTeaserCardMini.chartTitle')}</h3>
                <div className={styles.timeframeButtons}>
                  {timeframes.map((frame) => (
                    <button
                      key={frame}
                      type='button'
                      className={`${styles.timeframeButton} ${frame === activeTimeframe ? styles.active : ''}`}
                      aria-hidden
                      tabIndex={-1}>
                      {frame}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.chartContainer}>
                <svg className={styles.chartSvg} viewBox='0 0 100 100' preserveAspectRatio='none' aria-hidden>
                  <defs>
                    <linearGradient id='miniChartGradient' x1='0%' y1='0%' x2='0%' y2='100%'>
                      <stop offset='0%' stopColor='rgba(76, 175, 80, 0.3)' />
                      <stop offset='100%' stopColor='rgba(76, 175, 80, 0.05)' />
                    </linearGradient>
                  </defs>
                  <g className={styles.gridGroup}>
                    <line x1='0' y1='0' x2='100' y2='0' className={styles.gridLine} />
                    <line x1='0' y1='20' x2='100' y2='20' className={styles.gridLine} />
                    <line x1='0' y1='40' x2='100' y2='40' className={styles.gridLine} />
                    <line x1='0' y1='60' x2='100' y2='60' className={styles.gridLine} />
                    <line x1='0' y1='80' x2='100' y2='80' className={styles.gridLine} />
                    <line x1='0' y1='100' x2='100' y2='100' className={styles.gridLine} />
                    <line x1='0' y1='0' x2='0' y2='100' className={styles.gridLine} />
                    <line x1='20' y1='0' x2='20' y2='100' className={styles.gridLine} />
                    <line x1='40' y1='0' x2='40' y2='100' className={styles.gridLine} />
                    <line x1='60' y1='0' x2='60' y2='100' className={styles.gridLine} />
                    <line x1='80' y1='0' x2='80' y2='100' className={styles.gridLine} />
                    <line x1='100' y1='0' x2='100' y2='100' className={styles.gridLine} />
                  </g>
                  <g className={styles.chartDataGroup}>
                    <path d={areaPath} fill='url(#miniChartGradient)' className={styles.chartArea} />
                    <path d={pathData} fill='none' stroke='#4caf50' strokeWidth='0.5' />
                  </g>
                  <rect className={styles.revealMask} x='0' y='0' width='100' height='100' fill='#131a26' />
                </svg>
              </div>
            </div>
          </section>
        </div>
      </div>
    </EquivoxShellFlat>
  );
}
