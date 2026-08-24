import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export function getAuthCopy(t: CardKitTranslator) {
  return t.raw('mockData.AUTH_COPY') as {
    title: string;
    tabs: { login: string; register: string };
    google: string;
    dividerOr: string;
    email: { label: string; placeholder: string };
    password: { label: string; placeholder: string; forgot: string };
    submit: string;
  };
}
