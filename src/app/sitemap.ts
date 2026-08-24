import 'server-only';
import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://www.dylanlatimer.ca';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  // ---------------------------------------------------------------------------
  // Home
  // ---------------------------------------------------------------------------

  const homeEn: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/en`,
    changeFrequency: 'daily',
    priority: 1.0,
    alternates: { languages: { en: `${BASE_URL}/en`, fr: `${BASE_URL}/fr` } },
  };

  const homeFr: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/fr`,
    changeFrequency: 'daily',
    priority: 1.0,
    alternates: { languages: { en: `${BASE_URL}/en`, fr: `${BASE_URL}/fr` } },
  };

  // ---------------------------------------------------------------------------
  // Projects
  // ---------------------------------------------------------------------------

  const projectsEn: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/en/projects`,
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/en/projects`, fr: `${BASE_URL}/fr/projects` } },
  };

  const projectsFr: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/fr/projects`,
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/en/projects`, fr: `${BASE_URL}/fr/projects` } },
  };

  // ---------------------------------------------------------------------------
  // Equivox v1 landing
  // ---------------------------------------------------------------------------

  const equivoxV1En: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/en/equivox/v1`,
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/en/equivox/v1`, fr: `${BASE_URL}/fr/equivox/v1` } },
  };

  const equivoxV1Fr: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/fr/equivox/v1`,
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/en/equivox/v1`, fr: `${BASE_URL}/fr/equivox/v1` } },
  };

  // ---------------------------------------------------------------------------
  // Akuba landing
  // ---------------------------------------------------------------------------

  const akubaEn: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/en/akuba`,
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/en/akuba`, fr: `${BASE_URL}/fr/akuba` } },
  };

  const akubaFr: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/fr/akuba`,
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: { en: `${BASE_URL}/en/akuba`, fr: `${BASE_URL}/fr/akuba` } },
  };

  return [homeEn, homeFr, projectsEn, projectsFr, equivoxV1En, equivoxV1Fr, akubaEn, akubaFr];
}
