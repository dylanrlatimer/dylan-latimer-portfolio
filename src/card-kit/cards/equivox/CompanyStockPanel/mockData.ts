import type { CardKitCardTranslator } from '@/card-kit/i18n/useCardKitCard';

export type StockPanelMock = {
  symbol: string;
  percent: number;
  points: number[];
};

const GAINER_POINTS = [
  [4.57, 4.66, 4.72, 4.66, 4.7, 4.82, 4.85, 4.97, 5.04, 5.14, 5.13, 5.3, 5.14, 4.94, 4.95, 4.93, 4.98, 5.01, 5.03, 5.07, 5.12, 5.13],
  [8.75, 9.15, 9.3, 9.61, 9.64, 9.88, 9.23, 9.88, 10.11, 9.79, 9.77, 9.84, 10.14, 10.14, 10.11, 10.16, 10.22, 10.19, 10.18, 9.95, 9.76, 9.76],
  [32.27, 33.77, 34.22, 34.19, 34.78, 34.49, 34.51, 34.59, 34.22, 34.09, 34.38, 34.52, 34.73, 34.46, 34.51, 34.87, 34.9, 35.08, 35.17, 34.61, 35.06, 35.36],
  [215.43, 221.85, 223.49, 228.18, 224.66, 225, 226.18, 227.8, 228.38, 227.05, 225.3, 227.71, 232.7, 233.88, 233.09, 232.87, 233.81, 232.63, 234.26, 229.58, 230.52, 229.8],
] as const;

const LOSER_POINTS = [
  [630.99, 633.74, 628.08, 635.47, 622.02, 612.39, 615.16, 613.45, 617.77, 611.63, 603.02, 602.23, 601.36, 596.22, 589.04, 591.24, 583.03, 579.83, 570.41, 558.56, 557.37, 558.44],
  [56.11, 54.56, 53.34, 53.49, 53.1, 53.34, 52.7, 52.42, 52.46, 51.86, 51.37, 51.16, 50.81, 50.99, 50.11, 49.75, 49.62, 49.47, 49.48, 49.35, 49.96, 49.83],
  [149.12, 150.3, 154.8, 155.52, 151.3, 148.73, 147.87, 148.23, 148.96, 148.48, 146.67, 146.81, 148.65, 148.26, 147.98, 148.22, 148.31, 146.9, 144.58, 138.5, 138.25, 135.19],
  [27.12, 26.97, 27.46, 27.99, 27.38, 27.11, 27.19, 27, 27.19, 27.02, 26.7, 26.79, 27.25, 27.22, 26.73, 26.77, 26.52, 26.41, 26.03, 25.29, 25.66, 25.14],
] as const;

type TranslatedStock = { symbol: string; percent: number };

export function getStockPanelTopGainers(t: CardKitCardTranslator): StockPanelMock[] {
  const translated = t.raw('mockData.STOCK_PANEL_TOP_GAINERS') as TranslatedStock[];
  return translated.map((stock, index) => ({
    ...stock,
    points: [...GAINER_POINTS[index]],
  }));
}

export function getStockPanelTopLosers(t: CardKitCardTranslator): StockPanelMock[] {
  const translated = t.raw('mockData.STOCK_PANEL_TOP_LOSERS') as TranslatedStock[];
  return translated.map((stock, index) => ({
    ...stock,
    points: [...LOSER_POINTS[index]],
  }));
}

export function getStockPanelTooltip(t: CardKitCardTranslator) {
  return t('mockData.STOCK_PANEL_TOOLTIP');
}

export function getStockPanelSectionTitles(t: CardKitCardTranslator) {
  return t.raw('StockPanelSections.StockPanelSection.titles') as [string, string];
}
