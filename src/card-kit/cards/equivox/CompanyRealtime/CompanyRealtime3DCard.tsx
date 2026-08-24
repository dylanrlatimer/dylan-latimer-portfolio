'use client';

import { useEffect, useRef, useState } from 'react';
import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { getRealtimeCompany, getRealtimeKpis, getRealtimeTickLoop, REALTIME_LOOP_INTERVAL_MS } from './mockData';
import styles from './CompanyRealtime3DCard.module.css';

function RealtimePriceDisplay({ price, percent, highlight }: { price: number; percent: number; highlight: 'up' | 'down' | null }) {
  const staticClass = percent >= 0 ? styles.stockUp : styles.stockDown;
  const flashClass = highlight ? styles[highlight] : '';
  return <span className={`${styles.priceFlash} ${staticClass} ${flashClass}`}>${price.toFixed(2)}</span>;
}

function PriceChangeFlashMock({ percent }: { percent: number }) {
  const positive = percent >= 0;
  return (
    <span
      className={`${styles.priceFlash} ${styles.percentFlash} ${positive ? styles.stockUp : styles.stockDown} ${positive ? styles.up : styles.down}`}
      aria-hidden>
      {positive ? '+' : ''}
      {percent.toFixed(2)}%
    </span>
  );
}

function StaticChartMock() {
  return (
    <div className={styles.chartContainer} aria-hidden>
      <svg viewBox='0 0 680 250' className={styles.chartSvg}>
        <defs>
          <linearGradient id='mountain-fill-realtime' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='rgba(255,214,0,0.35)' />
            <stop offset='100%' stopColor='rgba(255,214,0,0.03)' />
          </linearGradient>
        </defs>
        <path
          d='M0 220 L40 210 L85 188 L130 168 L170 176 L212 148 L255 132 L300 122 L350 112 L390 128 L436 108 L480 96 L525 80 L566 66 L610 72 L680 40 L680 250 L0 250 Z'
          fill='url(#mountain-fill-realtime)'
        />
        <path
          d='M0 220 L40 210 L85 188 L130 168 L170 176 L212 148 L255 132 L300 122 L350 112 L390 128 L436 108 L480 96 L525 80 L566 66 L610 72 L680 40'
          className={styles.chartLine}
        />
      </svg>
    </div>
  );
}

export default function CompanyRealtime3DCard({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'company-realtime');
  const tickLoop = getRealtimeTickLoop(t);
  const company = getRealtimeCompany(t);
  const kpis = getRealtimeKpis(t);

  const [tickIndex, setTickIndex] = useState(0);
  const [priceHighlight, setPriceHighlight] = useState<'up' | 'down' | null>(null);
  const lastPriceRef = useRef<number | null>(null);

  const tick = tickLoop[tickIndex];

  useEffect(() => {
    const id = setInterval(() => {
      setTickIndex((i) => (i + 1) % tickLoop.length);
    }, REALTIME_LOOP_INTERVAL_MS);
    return () => clearInterval(id);
  }, [tickLoop.length]);

  useEffect(() => {
    const prev = lastPriceRef.current;
    if (prev !== null && tick.price !== prev) {
      setPriceHighlight(tick.price > prev ? 'up' : 'down');
      const timeout = setTimeout(() => setPriceHighlight(null), 400);
      lastPriceRef.current = tick.price;
      return () => clearTimeout(timeout);
    }
    lastPriceRef.current = tick.price;
  }, [tick.price]);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.inner}>
        <header className={`${styles.header} card`} aria-hidden>
          <div className={styles.companyRow}>
            <div className={styles.logo}>{company.logoLetter}</div>
            <div className={styles.nameSection}>
              <h1 className={styles.ticker}>{t('CompanyRealtime3DCard.tickerPrefix')}{company.ticker}</h1>
              <h2 className={styles.companyName}>{company.name}</h2>
            </div>
          </div>

          <div className={styles.heroRow}>
            <RealtimePriceDisplay price={tick.price} percent={tick.percent} highlight={priceHighlight} />
            <PriceChangeFlashMock percent={tick.percent} />
          </div>

          <div className={styles.kpiStrip}>
            {kpis.map((kpi) => (
              <div key={kpi.label} className={styles.kpiItem}>
                <span className={styles.kpiLabel}>{kpi.label}</span>
                <span className={styles.kpiValue}>{kpi.value}</span>
              </div>
            ))}
          </div>
        </header>

        <div className={`${styles.chartSection} card`} aria-hidden>
          <h3 className={styles.sectionTitle}>{t('CompanyRealtime3DCard.chartSectionTitle')}</h3>
          <StaticChartMock />
        </div>
      </div>
    </EquivoxShell3D>
  );
}
