'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { config } from './config';
import { FeaturedProductsSectionMock, FeaturedSellersSectionMock } from './HomepageFeaturedSections';
import styles from './HomepageFeaturedCard3D.module.css';

export default function HomepageFeaturedCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>
        <FeaturedSellersSectionMock />
        <FeaturedProductsSectionMock />
      </div>
    </AkubaShell3D>
  );
}
