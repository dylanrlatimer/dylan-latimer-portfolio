'use client';

import { useCallback } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';

export function useScrollToSection() {
  const pathname = usePathname();
  const router = useRouter();

  return useCallback(
    (sectionId: string, scrollOptions?: ScrollIntoViewOptions) => {
      // If home, scroll to section.
      if (pathname === '/') {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest', ...scrollOptions });
          window.history.pushState(null, '', `#${sectionId}`);
        }
        return;
      }

      // Else, navigate to section.
      router.push(`/#${sectionId}`);
    },
    [pathname, router],
  );
}
