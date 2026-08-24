import { routing } from '@/i18n/routing';

export type AppLocale = (typeof routing.locales)[number];

export const LOCALE_LABELS: Record<AppLocale, string> = {
  en: 'English',
  fr: 'Français',
};

export const LOCALE_FLAGS: Record<AppLocale, string> = {
  en: '/flags/us.svg',
  fr: '/flags/fr.svg',
};

export const LOCALE_OPEN_GRAPH: Record<AppLocale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
};
