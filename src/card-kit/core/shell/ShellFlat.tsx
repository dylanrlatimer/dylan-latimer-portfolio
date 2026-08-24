'use client';

import type { CSSProperties, ReactNode } from 'react';
import type { CardMiniConfig, CardMiniProps, CardKitThemeId } from '../contract';
import styles from './ShellFlat.module.css';

import '../styles/kit-root.css';
import '../styles/kit-primitives.css';
import '../../themes/equivox.css';
import '../../themes/equivox-layouts.css';
import '../../themes/akuba.css';
import '../../themes/demo.css';

export type ShellFlatProps = CardMiniProps &
  CardMiniConfig & {
    theme: CardKitThemeId;
    children: ReactNode;
    className?: string;
  };

const ENTRANCE_DELAY_CLASS: Record<NonNullable<CardMiniConfig['entranceDelay']>, string> = {
  none: '',
  short: styles.contentDelayShort,
  medium: styles.contentDelayMedium,
};

export function ShellFlat({
  children,
  theme,
  animateIn = true,
  aspectRatio,
  maxWidth,
  maxHeight,
  entranceDelay = 'none',
  frameless = false,
  className = '',
}: ShellFlatProps) {
  const frameStyle = {
    ...(aspectRatio && !frameless ? { '--kit-miniature-aspect': aspectRatio } : {}),
    ...(maxWidth && !frameless ? { '--kit-miniature-max-width': `${maxWidth}px` } : {}),
    ...(maxHeight && !frameless ? { '--kit-miniature-max-height': `${maxHeight}px` } : {}),
  } as CSSProperties;

  const contentClass = [styles.content, ENTRANCE_DELAY_CLASS[entranceDelay], className].filter(Boolean).join(' ');
  const rootClass = ['cardKitRoot', styles.root, frameless ? styles.rootFrameless : ''].filter(Boolean).join(' ');
  const frameClass = [styles.frame, frameless ? styles.frameless : ''].filter(Boolean).join(' ');

  return (
    <div
      className={rootClass}
      data-theme={theme}
      {...(frameless ? {} : { 'data-animate-in': animateIn ? 'true' : 'false' })}>
      <div className={frameClass} style={frameStyle}>
        <div className={contentClass}>{children}</div>
      </div>
    </div>
  );
}
