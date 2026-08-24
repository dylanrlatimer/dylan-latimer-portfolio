import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type RealtimeTickMock = {
  price: number;
  percent: number;
};

export function getRealtimeTickLoop(t: CardKitCardTranslator): RealtimeTickMock[] {
  return t.raw('mockData.REALTIME_TICK_LOOP') as RealtimeTickMock[];
}

export function getRealtimeCompany(t: CardKitCardTranslator) {
  return t.raw('mockData.REALTIME_COMPANY') as { ticker: string; name: string; logoLetter: string };
}

export function getRealtimeKpis(t: CardKitCardTranslator) {
  return t.raw('mockData.REALTIME_KPIS') as Array<{ label: string; value: string }>;
}

export const REALTIME_LOOP_INTERVAL_MS = 500;
