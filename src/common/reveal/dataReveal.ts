export const REVEAL_DATA_VISIBLE = 'visible' as const;
export const REVEAL_DATA_HIDDEN = 'hidden' as const;

export type RevealDataValue = typeof REVEAL_DATA_VISIBLE | typeof REVEAL_DATA_HIDDEN;

export function dataReveal(visible: boolean): RevealDataValue {
  return visible ? REVEAL_DATA_VISIBLE : REVEAL_DATA_HIDDEN;
}
