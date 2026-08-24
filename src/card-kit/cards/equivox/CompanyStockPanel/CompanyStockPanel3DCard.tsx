'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import { getStockPanelSectionTitles, getStockPanelTooltip, getStockPanelTopGainers, getStockPanelTopLosers } from './mockData';
import { StockPanelSection } from './StockPanelSections';
import styles from './CompanyStockPanel3DCard.module.css';

export default function CompanyStockPanel3DCard({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'company-stock-panel');
  const sectionTitles = getStockPanelSectionTitles(t);

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.panel}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{t('CompanyStockPanel3DCard.title')}</h3>
          <div className={styles.infoIcon} data-tooltip={getStockPanelTooltip(t)} aria-hidden>
            i
          </div>
        </div>

        <StockPanelSection title={sectionTitles[0]} stocks={getStockPanelTopGainers(t)} />
        <StockPanelSection title={sectionTitles[1]} stocks={getStockPanelTopLosers(t)} />
      </div>
    </EquivoxShell3D>
  );
}
