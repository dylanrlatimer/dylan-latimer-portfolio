'use client';

import { useLayoutEffect } from 'react';
import { usePathname } from '@/i18n/navigation';

// Sets html[data-page-ready] one rAF after each route change.
// This gates scroll-reveal animations (scroll-reveal.css) and fades out the
// #page-loader overlay, preventing drive-by animation and the initial paint flash.
export default function PageReadyGate() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    document.documentElement.removeAttribute('data-page-ready');

    const raf = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        // Next.js sets scrollRestoration='manual', suppressing native hash scroll.
        // data-scroll-block on the element overrides the default 'start' alignment.
        const el = document.getElementById(decodeURIComponent(hash));
        if (el) {
          const block = (el.dataset.scrollBlock as ScrollLogicalPosition | undefined) ?? 'start';
          el.scrollIntoView({ behavior: 'instant', block });
        }
      } else {
        // iOS can restore the previous scroll position after Next.js's own reset.
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      document.documentElement.setAttribute('data-page-ready', '');
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
