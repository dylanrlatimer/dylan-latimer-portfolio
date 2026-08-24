'use client';

import type { Card3DProps } from '../../../core/contract';
import { AkubaShell3D } from '../../../projects/shells';
import { SearchFiltersModalMock } from './SearchFiltersSections';
import { config } from './config';

export default function SearchFiltersCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <AkubaShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <SearchFiltersModalMock />
    </AkubaShell3D>
  );
}
