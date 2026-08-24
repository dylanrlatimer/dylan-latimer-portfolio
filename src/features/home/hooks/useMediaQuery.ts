import { useSyncExternalStore } from 'react';

/*
 * Subscribes to `window.matchMedia(query)`. Server snapshot defaults to `false`
 * so SSR and first paint stay deterministic; after hydrate, the real value applies.
 */
export function useMediaQuery(query: string, serverMatches = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => serverMatches,
  );
}
