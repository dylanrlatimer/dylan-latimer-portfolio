'use client';

import { useRef, useState, useEffect } from 'react';

export type HomeSectionId = 'hero' | 'hero-stack' | 'projects' | 'equivox' | 'contact';

const HOME_SECTIONS_BELOW_HERO = ['hero-stack', 'projects', 'equivox', 'contact'] as const;
const SCAN_LINE_FRAC_FROM_VIEWPORT_TOP = 0.28;

function isProjectsPath(path: string): boolean {
  return path.startsWith('/projects') || path.startsWith('/equivox') || path.startsWith('/akuba');
}

function computeActiveHomeSection(): HomeSectionId {
  const scanLineY = window.scrollY + window.innerHeight * SCAN_LINE_FRAC_FROM_VIEWPORT_TOP;
  let activeSection: HomeSectionId = 'hero';

  for (const sectionId of HOME_SECTIONS_BELOW_HERO) {
    const el = document.getElementById(sectionId);
    if (!el) continue;

    const sectionTopY = el.getBoundingClientRect().top + window.scrollY;
    const scanLineHasReachedThisSection = scanLineY >= sectionTopY;
    if (scanLineHasReachedThisSection) {
      activeSection = sectionId;
    }
  }

  return activeSection;
}

export function useActiveSection(pathname: string): {
  active: HomeSectionId;
  navigateTo: (id: HomeSectionId) => void;
} {
  const [active, setActive] = useState<HomeSectionId>(() => {
    if (isProjectsPath(pathname)) return 'projects';
    return 'hero';
  });

  const pendingScrollTargetRef = useRef<HomeSectionId | null>(null);

  useEffect(() => {
    if (isProjectsPath(pathname)) {
      setActive('projects');
      return;
    }
    if (pathname !== '/') return;

    const onScroll = () => {
      const nextSection = computeActiveHomeSection();
      const pendingTarget = pendingScrollTargetRef.current;

      if (pendingTarget !== null) {
        const scrollCaughtUpToTarget = nextSection === pendingTarget;
        if (scrollCaughtUpToTarget) {
          pendingScrollTargetRef.current = null;
          setActive(nextSection);
        }
        return;
      }

      setActive(nextSection);
    };

    const onScrollEnd = () => {
      if (pendingScrollTargetRef.current === null) return;
      pendingScrollTargetRef.current = null;
      setActive(computeActiveHomeSection());
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('scrollend', onScrollEnd);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
    };
  }, [pathname]);

  const navigateTo = (id: HomeSectionId) => {
    pendingScrollTargetRef.current = id;
    setActive(id);
  };

  return { active, navigateTo };
}
