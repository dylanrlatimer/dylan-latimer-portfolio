import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export function getModerationCopy(t: CardKitTranslator) {
  return t.raw('mockData.COPY') as {
    title: string;
    listingCount: string;
    searchPlaceholder: string;
    decision: string;
    dismiss: string;
    resolve: string;
    hideProduct: string;
    viewListing: string;
    sections: {
      report: string;
      target: string;
      reason: string;
      comment: string;
      seller: string;
      category: string;
      price: string;
      currentState: string;
    };
    status: {
      pending: string;
    };
  };
}

const FILTER_TAB_IDS = ['pending', 'resolved', 'dismissed', 'all'] as const;

export function getFilterTabs(t: CardKitTranslator) {
  const raw = t.raw('mockData.FILTER_TABS') as {
    items: Array<{ label: string; active: boolean }>;
  };

  return raw.items.map((tab, index) => ({
    id: FILTER_TAB_IDS[index],
    label: tab.label,
    active: tab.active,
  }));
}

const REPORT_META = [
  {
    id: '1',
    targetType: 'product' as const,
    selected: true,
    thumbnailGradient: 'linear-gradient(160deg, #fef3c7 0%, #d97706 50%, #92400e 100%)',
  },
  {
    id: '2',
    targetType: 'seller' as const,
    selected: false,
    thumbnailGradient: null,
  },
  {
    id: '3',
    targetType: 'review' as const,
    selected: false,
    thumbnailGradient: null,
  },
  {
    id: '4',
    targetType: 'product' as const,
    selected: false,
    thumbnailGradient: 'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  },
] as const;

export function getMockReports(t: CardKitTranslator) {
  const raw = t.raw('mockData.MOCK_REPORTS') as {
    items: Array<{
      title: string;
      reason: string;
      reporter: string;
      date: string;
      targetState: string;
    }>;
  };

  return raw.items.map((report, index) => ({
    ...REPORT_META[index],
    ...report,
  }));
}

export function getSelectedDetail(t: CardKitTranslator) {
  const raw = t.raw('mockData.SELECTED_DETAIL') as {
    title: string;
    reason: string;
    status: string;
    reporter: string;
    date: string;
    targetState: string;
    comment: string;
    target: {
      seller: string;
      category: string;
      price: string;
      currentState: string;
    };
  };

  return {
    ...raw,
    thumbnailGradient: 'linear-gradient(160deg, #fef3c7 0%, #d97706 50%, #92400e 100%)',
  };
}
