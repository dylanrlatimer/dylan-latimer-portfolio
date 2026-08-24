/** Shared prop the portfolio host may pass to any card. */
export type CardKitHostProps = {
  animateIn?: boolean;
};

/** Props the portfolio timeline (or preview harness) may pass to any 3D card. */
export type Card3DProps = CardKitHostProps & {
  borderUnlocked?: boolean;
};

/** Props the portfolio landing feature card link may pass to any mini card. */
export type CardMiniProps = CardKitHostProps;

/** Geometry + shell tuning. One `config.ts` per 3D card — do not inline in JSX. */
export type Card3DConfig = {
  pageWidth: number;
  frameHeight: number;
  desktopScale: number;
  rotateTransform: string;
  /** When the shell root is narrower than this (px), shrink logical page width so scaled paint fits. */
  fitPageWidthBelow?: number;
};

/** Frame tuning. One `miniConfig.ts` per mini card — do not inline in JSX. */
export type CardMiniConfig = {
  aspectRatio?: string;
  maxWidth?: number;
  maxHeight?: number;
  entranceDelay?: 'none' | 'short' | 'medium';
  /** Strip ShellFlat chrome — for teasers embedded inside a host frame (e.g. homepage featureFrame). Host may set `--kit-mini-shell-radius: 0` for sharp corners. */
  frameless?: boolean;
};

export type CardKitThemeId = 'equivox' | 'akuba' | 'demo';

export type CardKitCardKind = '3d' | 'mini';
