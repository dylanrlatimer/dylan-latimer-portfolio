export type EquivoxV1FeatureSlug = 'proposals' | 'discussions' | 'market-data' | 'holdings' | 'timeline' | 'auth-admin';

export const EQUIVOX_V1_FEATURE_SLUGS = [
  'proposals',
  'discussions',
  'market-data',
  'holdings',
  'timeline',
  'auth-admin',
] as const satisfies readonly EquivoxV1FeatureSlug[];

export function equivoxV1FeaturePath(slug: EquivoxV1FeatureSlug): string {
  return `/equivox/v1/features/${slug}`;
}

/** Previous / next wrap around the landing order (first feature's previous is the last; last feature's next is the first). */
export function getEquivoxV1FeatureNeighbors(slug: EquivoxV1FeatureSlug): {
  prev: EquivoxV1FeatureSlug;
  next: EquivoxV1FeatureSlug;
} | null {
  const i = EQUIVOX_V1_FEATURE_SLUGS.indexOf(slug);
  if (i === -1) return null;
  const len = EQUIVOX_V1_FEATURE_SLUGS.length;
  return {
    prev: EQUIVOX_V1_FEATURE_SLUGS[i === 0 ? len - 1 : i - 1]!,
    next: EQUIVOX_V1_FEATURE_SLUGS[i === len - 1 ? 0 : i + 1]!,
  };
}
