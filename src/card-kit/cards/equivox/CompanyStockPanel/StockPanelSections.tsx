'use client';

import type { StockPanelMock } from './mockData';
import styles from './CompanyStockPanel3DCard.module.css';

function MiniSparkline({ points, positive }: { points: number[]; positive: boolean }) {
  const width = 100;
  const height = 68;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);
  const stepX = width / (points.length - 1);

  const path = points
    .map((value, index) => {
      const x = index * stepX;
      const y = height - ((value - min) / span) * (height - 4) - 2;
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(' ');

  const areaPath = `${path} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={styles.sparkline} preserveAspectRatio='none' aria-hidden>
      <path d={areaPath} className={positive ? styles.sparkAreaUp : styles.sparkAreaDown} />
      <path d={path} className={positive ? styles.sparklineUp : styles.sparklineDown} />
    </svg>
  );
}

function StockCardMock({ stock }: { stock: StockPanelMock }) {
  const isUp = stock.percent >= 0;
  return (
    <div className={`${styles.stockCard} card`} aria-hidden>
      <div className={styles.stockHeader}>
        <span>{stock.symbol}</span>
        <span className={`${styles.priceFlash} ${isUp ? styles.stockUp : styles.stockDown}`}>
          {stock.percent > 0 ? '+' : ''}
          {stock.percent.toFixed(2)}%
        </span>
      </div>
      <div className={styles.sparklineWrap}>
        <MiniSparkline points={stock.points} positive={isUp} />
      </div>
    </div>
  );
}

export function StockPanelSection({ title, stocks }: { title: string; stocks: StockPanelMock[] }) {
  return (
    <div className={styles.section}>
      <h4>{title}</h4>
      <div className={styles.grid}>
        {stocks.map((stock) => (
          <StockCardMock key={stock.symbol} stock={stock} />
        ))}
      </div>
    </div>
  );
}
