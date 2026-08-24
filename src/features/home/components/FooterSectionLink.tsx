'use client';

import type { ReactNode } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { useScrollToSection } from '@/features/home/hooks/useScrollToSection';

type FooterSectionLinkProps = {
  sectionId: string;
  className?: string;
  children: ReactNode;
  scrollOptions?: ScrollIntoViewOptions;
};

export function FooterSectionLink({ sectionId, className, children, scrollOptions }: FooterSectionLinkProps) {
  const pathname = usePathname();
  const scrollToSection = useScrollToSection();

  if (pathname === '/') {
    return (
      <a
        href={`#${sectionId}`}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(sectionId, scrollOptions);
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={`/#${sectionId}`} className={className}>
      {children}
    </Link>
  );
}
