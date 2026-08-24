import { AKUBA_LIVE_URL, EQUIVOX_LIVE_URL } from '@/config/projectLiveUrls';

export type PortfolioProject = {
  id: string;
  href: string;
  coverImage: string;
  systemCount: number;
  liveUrl?: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'equivox',
    href: '/equivox/v1',
    coverImage: '/images/project-cover-equivox.png',
    systemCount: 6,
    liveUrl: EQUIVOX_LIVE_URL,
  },
  {
    id: 'akuba',
    href: '/akuba',
    coverImage: '/images/project-cover-akuba.png',
    systemCount: 8,
    liveUrl: AKUBA_LIVE_URL,
  },
];
