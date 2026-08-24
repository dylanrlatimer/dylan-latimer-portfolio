import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export function getReportCopy(t: CardKitTranslator) {
  return t.raw('mockData.REPORT_COPY') as {
    heading: string;
    description: string;
    reason: string;
    selectedReason: string;
    detailsOptional: string;
    details: string;
    submitReport: string;
  };
}
