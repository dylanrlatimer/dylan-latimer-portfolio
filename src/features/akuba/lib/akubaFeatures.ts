export type AkubaFeatureSlug =
  'homepage' | 'search' | 'listings' | 'seller-application' | 'seller-dashboard' | 'admin-curation' | 'moderation' | 'auth-identity';

export const AKUBA_FEATURE_SLUGS = [
  'homepage',
  'search',
  'listings',
  'seller-application',
  'seller-dashboard',
  'admin-curation',
  'moderation',
  'auth-identity',
] as const satisfies readonly AkubaFeatureSlug[];

export function akubaFeaturePath(slug: AkubaFeatureSlug): string {
  return `/akuba/features/${slug}`;
}

export function getAkubaFeatureNeighbors(slug: AkubaFeatureSlug): {
  prev: AkubaFeatureSlug;
  next: AkubaFeatureSlug;
} | null {
  const i = AKUBA_FEATURE_SLUGS.indexOf(slug);
  if (i === -1) return null;
  const len = AKUBA_FEATURE_SLUGS.length;
  return {
    prev: AKUBA_FEATURE_SLUGS[i === 0 ? len - 1 : i - 1]!,
    next: AKUBA_FEATURE_SLUGS[i === len - 1 ? 0 : i + 1]!,
  };
}
